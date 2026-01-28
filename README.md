# Typed Formily JSON-Schema

[![NPM](https://nodei.co/npm/typed-formily-json-schema.svg)](https://www.npmjs.com/package/typed-formily-json-schema)

**在WEB端的Monaco JSON编辑器中编写Formily JSON-Schema配置，获得TypeScript般丝滑的类型提示体验**

<img src="assets/demo.gif" width="500" />

> 专为Formily JSON-Schema配置项**校验和类型提示**提供的JSON-Schema文件。  
> 适用于浏览器内嵌版本的Monaco Editor和本地编辑器。  
> 在使用**纯JSON**编写Formily表单配置时，可以获得类似Typescript类型提示的编辑体验。  
> 对于`x-component`字段，当填写正确的组件名（目前仅支持formily-antd及其衍生组件库）时，
> 可以在`x-component-props`字段处获得对应组件属性的智能提示。
> 
> **由于JSON-Schema表达能力相比原始Typescript定义有所不足，另外该项目还在初期迭代阶段（解析脚本写的比较糙），提供的类型会有一定程度的信息损失，见谅。**

## NPM目录说明
* `./json-schema` 存放了所有的原始json-schema，可以直接在本地编辑器的JSON文件中使用$refs引用
  * `./json-schema/i-schema.json` 包含所有组件的json-schema定义
  * `./json-schema/i-schema.pure.json` 仅ISchema的json-schema定义
* `./esm`、`./cjs` ESModule和CommonJS的索引文件，适合直接在Monaco Editor中注册使用

## 使用方式
```shell
npm install typed-formily-json-schema
```
### 索引文件说明
索引文件导出了什么？以下是示例
```typescript
type Schema = {
  [key: string | number]: any;
};
interface SchemaConfig {
  uri: string;
  schema: Schema;
}
const schemaConfigs: SchemaConfig[] = [
  // 主入口（ISchema）的json-schema
  {
    uri:'http://typed-formily-json-schema/i-schema.json', // 注册到Monaco中的资源标识符
    schema: { // 对应的JSON-Schema定义
      //... 
    }
  },
  {
    uri:'http://typed-formily-json-schema/array-base-item.json', // 注册到Monaco中的资源标识符
    schema: { // 对应的JSON-Schema定义
      //... 
    }
  },
  // ...其他组件和css属性的json-schema定义
]
```

### 在Monaco中注册
```typescript
import { schemaConfigs } from 'typed-formily-json-schema';
//...
monacoInstance.languages.json.jsonDefaults.setDiagnosticsOptions({
  ...monacoInstance.languages.json.jsonDefaults.diagnosticsOptions,
  validate: true,
  schemas: [
    {
      uri: 'http://my-server/config.json',
      schema: {
        $schema: 'http://json-schema.org/draft-07/schema#',
        properties: { // 当Formily配置是你的业务配置json的其中一个字段时
          name: { // 你的业务字段定义
            //...
          },
          type: {
            //...
          },
          schema: {
            $ref: 'http://formily-type-schema/i-schema.json' // 主入口注册的uri
          }
        }
        // 如果你没有其他业务字段，也可以直接用$ref注册主入口的json-schema
        // $ref: 'http://formily-type-schema/i-schema.json'
      },
      fileMatch: [
        // 你想要绑定的编辑器Model URI，例如
        monaco.Uri.parse(myModelPath).toString(),
      ]
    },
    // 将导入的所有json-schema直接注册在这里
    ...schemaConfigs
  ]
});
//...
```



