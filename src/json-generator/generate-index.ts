import fs from 'fs';
import path from 'node:path';
import $RefParser from '@apidevtools/json-schema-ref-parser';
import * as babel from '@babel/core';
import * as ts from 'typescript';
import {ModuleKind, ScriptTarget} from 'ts-morph';
import {JSONSchema7} from 'json-schema';

const URI_PREFIX = 'http://formily-type-schema/';

const schemaPath = path.resolve('json-schema');
const esmPath = path.resolve('esm');
const cjsPath = path.resolve('cjs');

function kebabToCamelCase(kebabStr: string): string {
  return kebabStr
    .split(/[\.-]/)
    .map((word, index) => {
      if (index === 0) {
        return word.toLowerCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join('');
}

function traverseDirectory(dir: string, baseDir = dir, fileList: { name: string; path: string }[] = []) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const relativePath = path.relative(baseDir, fullPath);

    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      traverseDirectory(fullPath, baseDir, fileList);
    }
    else if (path.parse(fullPath).ext === '.json') {
      fileList.push({
        name: `${kebabToCamelCase(path.parse(fullPath).name)}Schema`,
        path: relativePath,
      });
    }
  });

  return fileList;
}

const generateCode = () => {
  const fileList = traverseDirectory(schemaPath);
  const importStatements: string[] = [];
  const schemaConfigStatements: string[] = [];
  fileList.forEach(file => {
    importStatements.push(`import ${file.name} from './json-schema/${file.path}';`);
    schemaConfigStatements.push(`{
      uri: '${URI_PREFIX}${path.parse(file.path).base}',
      schema: replaceRefs(${file.name}, '${URI_PREFIX}')
    }`);
  });

  const codeSegment = fs.readFileSync(path.join(__dirname, 'index-code-segments')).toString();

  const statements: string[] = [
    importStatements.join('\n'),
    codeSegment,
    `export const schemaConfigs: SchemaConfig[] = [
      ${schemaConfigStatements.join(',\n')}
    ];`,
    'export default schemaConfigs;',
  ];

  return statements.join('\n');
}

function generateIndex(tsCode: string) {
  // Babel configuration
  const babelConfigEsm = {
    presets: [
      [ '@babel/preset-env', { modules: false } ],
      '@babel/preset-typescript'
    ],
    filename: 'file.ts', // Add filename here
  };

  const babelConfigCjs = {
    presets: ['@babel/preset-env', '@babel/preset-typescript'],
    plugins: ['@babel/plugin-transform-modules-commonjs'],
    filename: 'file.ts', // Add filename here
  };

  // Convert TypeScript to ESM
  const esmResult = babel.transformSync(tsCode, babelConfigEsm);
  fs.writeFileSync(path.join(esmPath, 'index.js'), esmResult?.code as string);

  // Convert TypeScript to CJS
  const cjsResult = babel.transformSync(tsCode, babelConfigCjs);
  fs.writeFileSync(path.join(cjsPath, 'index.js'), cjsResult?.code as string);

  // Generate TypeScript declaration file
  const tsConfig = {
    compilerOptions: {
      target: ScriptTarget.ESNext,
      module: ModuleKind.CommonJS,
      strict: true,
      skipLibCheck: true,
      forceConsistentCasingInFileNames: true,
      declaration: true,
      emitDeclarationOnly: true,
      resolveJsonModule: true,
      esModuleInterop: true,
      include: [
        `${schemaPath}/**/*.json`
      ]
    },
  };
  const host = ts.createCompilerHost(tsConfig.compilerOptions);
  host.writeFile = (filePath, content) => {
    fs.writeFileSync(path.join(esmPath, 'index.d.ts'), content);
    fs.writeFileSync(path.join(cjsPath, 'index.d.ts'), content)
  }

  const sourceFilePath = path.resolve('index.ts');
  fs.writeFileSync(sourceFilePath, tsCode);
  const program = ts.createProgram([sourceFilePath], tsConfig.compilerOptions, host);
  const emitResult = program.emit();
  fs.rmSync(sourceFilePath);

  const allDiagnostics = ts.getPreEmitDiagnostics(program).concat(emitResult.diagnostics);

  allDiagnostics.forEach(diagnostic => {
    if (diagnostic.file && diagnostic.start) {
      const { line, character } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
      const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
      console.log(`${diagnostic.file.fileName} (${line + 1},${character + 1}): ${message}`);
    } else {
      console.log(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
    }
  });
}

const generateBundle = () => {
  if (fs.existsSync(path.join(schemaPath, 'i-schema.json'))) {
    $RefParser.bundle(path.join(schemaPath, 'i-schema.json'))
      .then(bundledSchema => {
        // 递归函数来更新所有 $ref 指针
        function updateRefs(obj: any, basePath: string): void {
          if (typeof obj === 'object' && obj !== null) {
            for (const key in obj) {
              if (key === '$ref' && typeof obj[key] === 'string') {
                // 更新 $ref 指针
                if (obj[key].startsWith('#/')) {
                  obj[key] = basePath + obj[key].substring(1);
                }
              } else {
                // 递归处理嵌套对象
                updateRefs(obj[key], basePath);
              }
            }
          }
        }
        if (bundledSchema.definitions && (bundledSchema.definitions.ISchema as JSONSchema7).allOf?.[1]) {
          updateRefs((bundledSchema.definitions.ISchema as JSONSchema7).allOf?.[1], '#/definitions/ISchema');
        }
        fs.writeFileSync(path.join(schemaPath, 'bundle.json'), JSON.stringify(bundledSchema, null, 2));
      })
      .catch(e => console.error(e));
  }
}


const run = () => {
  if (fs.existsSync(esmPath)) {
    fs.rmSync(esmPath, { recursive: true, force: true });
  }
  if (fs.existsSync(cjsPath)) {
    fs.rmSync(cjsPath, { recursive: true, force: true });
  }

  fs.mkdirSync(esmPath);
  fs.cpSync(schemaPath, path.join(esmPath, 'json-schema'), { recursive: true });

  fs.mkdirSync(cjsPath);
  fs.cpSync(schemaPath, path.join(cjsPath, 'json-schema'), { recursive: true });
  generateBundle();
  generateIndex(generateCode());
}

export default run;
