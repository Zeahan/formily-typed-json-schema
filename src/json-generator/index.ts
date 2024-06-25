import {
  createProgram,
  createParser,
  SchemaGenerator,
  createFormatter,
  DEFAULT_CONFIG,
  SubNodeParser,
  CompletedConfig,
} from "ts-json-schema-generator";
import fs from "fs";
import {UnionStringFormatter} from './union-string-formatter';
import { CssPlaceHolderFormatter } from './css-placeholder-formatter';
import path from 'node:path';
import components from '../types/components';
import {JSONSchema7} from 'json-schema';
import generateIndex from './generate-index';

interface Schema extends JSONSchema7 {
  markdownDescription?: string;
}

const schemaOutDir = path.resolve('json-schema');

function generate(srcType: string, srcPath: string, options: Partial<CompletedConfig> = {}) {
  console.log(`[Generate JSON-Schema] ${srcType}`);

  const config: CompletedConfig = {
    ...DEFAULT_CONFIG,
    tsconfig: require.resolve("../../tsconfig.generator.json"),
    skipTypeCheck: true,
    markdownDescription: true,
    expose: "all",
    type: srcType,
    path: srcPath,
    ...options
  };
  const formatter = createFormatter(config, (fmt, circularReferenceTypeFormatter) => {
    fmt.addTypeFormatter(new CssPlaceHolderFormatter('./css-properties.json'));
    fmt.addTypeFormatter(new UnionStringFormatter(circularReferenceTypeFormatter));
  });

  const program = createProgram(config);
  const parser = createParser(program, config);
  const generator = new SchemaGenerator(program, parser, formatter, config);
  const schema = generator.createSchema(config.type);
  const schemaString = JSON.stringify(schema, null, 2);
  console.log(`[Generate JSON-Schema] ✔️ ${srcType}, done.`);
  return { schema, schemaString };
}


function handleCss() {
  const { schemaString, schema } = generate(
    'ReactCSSProperties',
    require.resolve("../schema-types/css-properties.schema.d.ts"),
    { topRef: false }
  )
  const outputPath = path.join(schemaOutDir, 'components', 'css-properties.json');
  fs.writeFileSync(outputPath, schemaString);
  return schema
}

function handleComponents() {
  const refDeclarations: Schema[] = [];

  components.forEach(component => {
    const { name, nameInFormilySchema, schemaTypePath, kebabName, url } = component;
    const { schema } = generate(
      `${name}Props`,
      schemaTypePath,
      { topRef: false }
    );
    const componentDescription = url ? `**${name}**\r${url}` : '';
    if (
      typeof schema?.definitions?.[`${name}Props`] === 'object'
      && componentDescription
    ) {
      (schema?.definitions?.[`${name}Props`] as Schema).description = componentDescription;
      (schema?.definitions?.[`${name}Props`] as Schema).markdownDescription = componentDescription;
    }

    refDeclarations.push({
      if: {
        properties: {
          'x-component': ({
            description: componentDescription,
            const: nameInFormilySchema,
            markdownDescription: componentDescription,
          }) as Schema
        }
      },
      then: {
        properties: {
          'x-component-props': {
            $ref: `./components/${kebabName}.json`,
          }
        }
      }
    }, {
      if: {
        properties: {
          'x-decorator': ({
            description: componentDescription,
            const: nameInFormilySchema,
            markdownDescription: componentDescription,
          }) as Schema
        }
      },
      then: {
        properties: {
          'x-decorator-props': {
            $ref: `./components/${kebabName}.json`,
          }
        }
      }
    });

    const schemaInFile: Schema = {
      ...schema,
      definitions: {
        ...schema.definitions || {},
        ReactCSSProperties: {
          $ref: './css-properties.json',
        }
      }
    }
    fs.writeFileSync(path.join(schemaOutDir, 'components', `${kebabName}.json`), JSON.stringify(schemaInFile, null, 2));
  });

  return { refDeclarations };
}

function handleISchema(cssSchema: Schema, componentSchemas: { refDeclarations: Schema[] }) {
  const { schemaString, schema } = generate(
    'ISchema',
    require.resolve("../schema-types/ischema.d.ts")
  );
  const refSchema = {
    ...schema,
    definitions: {
      ...schema.definitions,
      ISchema: {
        allOf: [
          schema.definitions?.ISchema || {},
          {
            allOf: componentSchemas.refDeclarations
          }
        ]
      }
    }
  }
  fs.writeFileSync(
    path.join(schemaOutDir, 'i-schema.pure.json'),
    schemaString
  );
  fs.writeFileSync(
    path.join(schemaOutDir, 'i-schema.json'),
    JSON.stringify(refSchema, null, 2)
  );
}

if (fs.existsSync(schemaOutDir)) {
  fs.rmSync(schemaOutDir, { recursive: true, force: true });
}

fs.mkdirSync(schemaOutDir);
fs.mkdirSync(path.join(schemaOutDir, 'components'))

const cssSchema = handleCss();
const componentSchemas = handleComponents();
handleISchema(cssSchema, componentSchemas);
generateIndex()
