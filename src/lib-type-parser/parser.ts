import {Project, SourceFile, Type, TypeFormatFlags, ArrayTypeNode} from "ts-morph";
import * as fs from "fs";
import * as prettier from "prettier";
import * as crypto from 'node:crypto';

const project = new Project({
  compilerOptions: {
    strict: true,
    lib: ["lib.es2015.d.ts"],
  },
  tsConfigFilePath: require.resolve("../../tsconfig.generator.json"),
});

// 判断类型是否是内置类型的辅助函数
function isBuiltinType(type: Type): boolean {
  const symbol = type.getSymbol();
  if (!symbol) return false;

  const declarations = symbol.getDeclarations();
  if (declarations.length === 0) return false;

  // 检查第一个声明的文件路径是否包含 'node_modules/typescript/lib'
  const declarationFilePath = declarations[0].getSourceFile().getFilePath();
  return declarationFilePath.includes('node_modules/typescript/lib');
}

function isFromReact(type: Type): boolean {
  if (type.getText().startsWith('ComponentProps')) {
    return false;
  }
  const symbol = type.getSymbol();
  if (!symbol) return false;

  const declarations = symbol.getDeclarations();
  if (declarations.length === 0) return false;

  const declarationFilePath = declarations[0].getSourceFile().getFilePath();
  return declarationFilePath.includes('node_modules/react')
    || declarationFilePath.includes('@types/react')
    || declarationFilePath.includes('@types/react-dom');
}

function isReactNodeLike(type: Type): boolean {
  if (
    type.getText() === 'Iterable<React.ReactNode>'
    || type.getText() === 'React.ReactNode'
    || type.getSymbol()?.getFullyQualifiedName() === 'React.ReactNode'
    || type.getText() === 'React.ReactNode[]'
    || type.getSymbol()?.getFullyQualifiedName() === 'React.ReactNode[]'
    || type.getSymbol()?.getFullyQualifiedName().startsWith('React.ReactElement')
    || type.getSymbol()?.getFullyQualifiedName().startsWith('React.ReactPortal')
  ) {
    return true
  }
  return false
}

function isTemplateLiteralType(type: Type): boolean {
  const typeText = type.getText();
  return typeText.startsWith("`") && typeText.endsWith("`");
}

class ObjectPropFormatter {
  private sourceFile: SourceFile;
  constructor(private project: Project) {
    this.sourceFile = project.createSourceFile(
      'temp.ts',
      `
      interface RawExpType<E extends string, T> {
          ['x-raw-exp']: E,
          ['x-raw-type']: T
      }
    `, { overwrite: true });
  }

  public formatObjectProp (objectString: string, propertyMap: Map<string, { text: string, isOptional: boolean }>): string {
    const formatProp = (name: string, type: Type, propertyInfo: { text: string; isOptional: boolean }): {
      declaration: string;
      description: string;
    } => {
      const { text, isOptional } = propertyInfo;

      const getDescription = (rawExp: string | string[]) => {
        const requiredHint = !isOptional ? `必填属性 **${name}**` : '';
        const expString = rawExp instanceof Array ? rawExp.join(';\r') : rawExp;
        const tsHint = expString.length ? `表达式类型参考：\r\`\`\`typescript\r${expString}\r\`\`\`` : '';
        return [requiredHint, tsHint].filter(Boolean).join('\r')
      }

      if (type.getSymbol() === RawExpType.getSymbol()) {
        const { rawType, rawExp } = handleRawExpType(type);
        return {
          declaration: rawType.getText(),
          description: getDescription(rawExp),
        }
      }

      if (type.isUnion() && !type.isBoolean()) {
        const rawExpList: string[] = [];

        const allUnionTypes = type.getUnionTypes().filter(o => !o.isUndefined()).flatMap(o => {
          if (o.getSymbol() === RawExpType.getSymbol()) {
            const { rawType, rawExp } = handleRawExpType(o);
            rawExpList.push(rawExp);
            return rawType.isUnion() ? rawType.getUnionTypes() : [rawType];
          }

          return o;
        });

        const hasCompleteBoolean = new Set(allUnionTypes.filter(o => o.isBooleanLiteral())).size > 1;

        const unionTypes = allUnionTypes.map(o => {
          if (o.isBooleanLiteral() && hasCompleteBoolean) {
            return o.getBaseTypeOfLiteralType();
          }
          return o;
        });

        return {
          declaration: [...new Set(unionTypes.map(o => o.getText()))].join(' | '),
          description: getDescription(rawExpList),
        };
      }

      return {
        declaration: text,
        description: getDescription([])
      }
    }

    const id = crypto.createHash('md5').update(JSON.stringify([objectString, propertyMap])).digest('hex').substring(0, 16);

    this.sourceFile.addStatements(`
    interface Object_${id} ${objectString}
  `)

    const objectType = this.sourceFile.getInterfaceOrThrow(`Object_${id}`).getType();

    const RawExpType = this.sourceFile.getInterfaceOrThrow('RawExpType').getType();
    const handleRawExpType = (t: Type) => {
      const rawTypeProp = t.getPropertyOrThrow('x-raw-type');
      const rawType = rawTypeProp.getTypeAtLocation(rawTypeProp.getDeclarations()[0]);
      const rawExpProp = t.getPropertyOrThrow('x-raw-exp');
      const rawExp = rawExpProp.getTypeAtLocation(rawExpProp.getDeclarations()[0]).getLiteralValueOrThrow().toString();
      return {
        rawType,
        rawExp
      }
    }

    const camelCaseRegex = /^[a-z]+([A-Z][a-z]*)*$/;
    const properties = objectType.getProperties();
    const propertyStrings = properties.map(prop => {
      const propType = prop.getTypeAtLocation(prop.getDeclarations()[0]);
      const name = camelCaseRegex.test(prop.getName()) ? prop.getName() : `'${prop.getName()}'`;

      const propertyInfo = propertyMap.get(name) as { text: string; isOptional: boolean };

      const { declaration, description } = formatProp(name, propType, propertyInfo);

      const comment = description.length ? `/**\r${description}\r*/` : '';
      return `${comment}\r${name}${propertyInfo.isOptional ? '?' : ''}: ${declaration};`;
    });

    return `{${propertyStrings.join("\r")}}`;
  }
}



// 递归展开类型引用
function inlineType(
  objectFormatter: ObjectPropFormatter,
  type: Type,
  parent?: Type,
  processedTypes = new Map<Type, string | null>(),
): string {
  const visited = processedTypes.has(type);
  if (visited) {
    // 如果类型已经处理过，返回类型的文本表示以避免无限循环
    const r = processedTypes.get(type)
    if (!!r) {
      return r;
    }
    return `RawExpType<'${type.getText(undefined, TypeFormatFlags.UseFullyQualifiedType)}', any>`;
  }

  // 将当前类型添加到已处理类型集合中
  processedTypes.set(type, null);

  const needParenthesized = parent?.isUnion() || parent?.isIntersection() || parent?.isArray();
  const isProp = parent?.isObject() && !parent?.isIntersection() && !parent?.isArray() && !(type.getCallSignatures().length > 0);
  const rec = (t: Type) => inlineType(objectFormatter, t, type, processedTypes);

  const result = (() => {
    if (isReactNodeLike(type)) {
      if (type.isArray() && isReactNodeLike(type.getArrayElementType() as Type)) {
        if (isProp) {
          return `RawExpType<'ReactNode[]', (string | number | boolean | null | (string | number | boolean | null)[])[]>`;
        }
        return '(string | number | boolean | null | (string | number | boolean | null)[])[]'
      }
      if (isProp) {
        return `RawExpType<'ReactNode', string | number | boolean | null | (string | number | boolean | null)[]>`;
      }
      return 'string | number | boolean | null | (string | number | boolean | null)[]'
    }
    if (type.getSymbol()?.getFullyQualifiedName() === 'React.CSSProperties') {
      if (isProp) {
        return `RawExpType<'React.CSSProperties', '<css-properties>'>`;
      }
      return '\'<css-properties>\''
    }
    if (type.getCallSignatures().length > 0) {
      const text = type.getText(undefined, TypeFormatFlags.UseAliasDefinedOutsideCurrentScope);
      if (isProp) {
        return `RawExpType<'${text}', string>`;
      }
      return 'string'
    }
    if (isBuiltinType(type) && !type.isArray() && type.getText().startsWith('Ite')) {
      return type.getText(undefined, TypeFormatFlags.UseFullyQualifiedType);
    }
    if (type.isUnion() && !type.isBoolean()) {
      const unionTypes = type.getUnionTypes().filter(o => !o.isUndefined());
      let noneBooLiteralTypes = unionTypes.filter(o => !o.isBooleanLiteral());
      const booleanLiteralTypes =
        new Set(unionTypes.filter(o => o.isBooleanLiteral())).size > 1
          ? [unionTypes.find(o => o.isBooleanLiteral())?.getBaseTypeOfLiteralType()]
          : unionTypes.filter(o => o.isBooleanLiteral());
      const text = [
        ...new Set([
          ...booleanLiteralTypes,
          ...noneBooLiteralTypes,
        ].map(o => rec(o as Type))),
      ].join(' | ')
      return needParenthesized ? `(${text})` : text;
    }
    if (type.isIntersection()) {
      const intersectionTypes = type.getIntersectionTypes().filter(o => o.getText() !== '{}');
      const text = intersectionTypes.map(o => rec(o)).join(" & ");
      return needParenthesized ? `(${text})` : text;
    }
    if (type.isObject() && !type.isArray() && !(type.getCallSignatures().length > 0)) {
      const camelCaseRegex = /^[a-z]+([A-Z][a-z]*)*$/;
      const properties = type.getProperties();
      const propertyMap = new Map<string, {
        text: string,
        isOptional: boolean,
      }>();
      const propertyStrings = properties.map(prop => {
        const name = camelCaseRegex.test(prop.getName()) ? prop.getName() : `'${prop.getName()}'`;
        const declaration = prop.getDeclarations()[0];
        const propType = declaration ? prop.getTypeAtLocation(prop.getDeclarations()[0]) : prop.getDeclaredType();
        const valueDeclarationString = rec(propType);
        propertyMap.set(name, {
          text: valueDeclarationString,
          isOptional: prop.isOptional(),
        })
        return `${name}${prop.isOptional() ? '?' : ''}: ${valueDeclarationString};`
      });
      return objectFormatter.formatObjectProp(`{${propertyStrings.join("\r")}}`, propertyMap);
    }
    if (type.isArray()) {
      const elementType = type.getArrayElementTypeOrThrow();
      return `${rec(elementType)}[]`
    }
    if (isTemplateLiteralType(type)) {
      return 'string';
    }
    return type.getText(undefined, TypeFormatFlags.UseFullyQualifiedType);
  })();

  // 将当前类型添加到已处理类型集合中
  processedTypes.set(type, result);
  return result;
}

export function parse (path: string, name: string, outputPath: string) {
  console.log(`[parse type] - ${name}`)
  // 添加类型声明文件内容
  const sourceFile = project.addSourceFileAtPathIfExists(path);
  // 获取目标类型的声明
  const targetInterface = sourceFile?.getInterface(name);
  const targetType = sourceFile?.getTypeAlias(name);

  const target = targetInterface || targetType;

  if (!target) {
    throw new Error(`type or interface "${name}" not found`);
  }

  const objectFormatter = new ObjectPropFormatter(project);
  // 获取目标类型的内联版本
  const inlinedTypeString = target ? inlineType(objectFormatter, target.getType()) : '';
  // 构建结果字符串
  const result = targetInterface ? `
    interface ${name} ${inlinedTypeString}
  ` : `
    type ${name} = ${inlinedTypeString}
  `;
  prettier.format(result, { parser: "typescript", singleQuote: true })
    .then(_result => {
      fs.writeFileSync(outputPath, _result);
      console.log(`[parse type] - ${name}, done`)
    });
}
