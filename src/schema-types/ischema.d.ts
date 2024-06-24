type ISchema = Stringify<{
  version?: string;
  name?: SchemaKey;
  /**
   * 标题
   */
  title?: string;
  /**
   * 描述
   */
  description?: string;
  /**
   * 默认值
   */
  default?: any;
  /**
   * 是否只读
   */
  readOnly?: boolean;
  /**
   * 是否只写
   */
  writeOnly?: boolean;
  /**
   * 字段类型
   */
  type?: SchemaTypes | string;
  /**
   * 枚举
   * 注：Radio、Checkbox、Select等使用
   * https://react.formilyjs.org/zh-CN/api/shared/schema#schemaenum
   */
  enum?: SchemaEnum;
  /**
   * 校验字段值是否与 const 的值相等
   */
  const?: any;
  /**
   * 校验字段值是否可被 multipleOf 的值整除
   */
  multipleOf?: number;
  /**
   * 校验最大值(大于)
   */
  maximum?: number;
  /**
   * 校验最大值（大于等于）
   */
  exclusiveMaximum?: number;
  /**
   * 校验最小值(小于)
   */
  minimum?: number;
  /**
   * 最小值（小于等于）
   */
  exclusiveMinimum?: number;
  /**
   * 字符串：校验最大长度
   */
  maxLength?: number;
  /**
   * 字符串：校验最小长度
   */
  minLength?: number;
  /**
   * 正则校验规则
   * 注：通过正则表达式自定义校验
   */
  pattern?: string;
  /**
   * 最大条目数
   */
  maxItems?: number;
  /**
   * 最小条目数
   */
  minItems?: number;
  /**
   * 是否校验重复
   */
  uniqueItems?: boolean;
  /**
   * 最大属性数量
   */
  maxProperties?: number;
  /**
   * 最小属性数量
   */
  minProperties?: number;
  /**
   * 是否必填
   */
  required?: string[] | boolean | string;
  /**
   * 正则校验格式
   * 注：字符串型格式校验器，选择一种内置或自定义格式（需要在应用中注册），通过固定的正则表达式进行校验
   */
  format?: ValidatorFormats;
  /**
   * 从 Schema 预定义中读取 Schema 并合并至当前 Schema
   */
  $ref?: string;
  $namespace?: string;
  /**
   * Schema预定义
   * https://react.formilyjs.org/zh-CN/api/shared/schema#schemaproperties
   */
  definitions?: SchemaProperties;
  /**
   * 属性描述
   * 注：适用于object类型字段
   * https://react.formilyjs.org/zh-CN/api/shared/schema#schemaproperties
   */
  properties?: SchemaProperties;
  /**
   * 数组描述
   * 注：适用于array类型字段
   */
  items?: SchemaItems;
  /**
   * 额外数组元素描述
   */
  additionalItems?: ISchema;
  /**
   * 动态匹配对象的某个属性的 Schema
   * https://react.formilyjs.org/zh-CN/api/shared/schema#schemaproperties
   */
  patternProperties?: SchemaProperties;
  /**
   * 匹配对象额外属性的 Schema
   */
  additionalProperties?: ISchema;
  /**
   * 指定字段当前值（非默认值）
   */
  ['x-value']?: any;
  /**
   * UI 展示顺序
   */
  ['x-index']?: number;
  /**
   * UI 交互模式
   * https://core.formilyjs.org/zh-CN/api/models/field#fieldpatterntypes
   */
  ['x-pattern']?: FieldPatternTypes;
  /**
   * UI 展示
   * https://core.formilyjs.org/zh-CN/api/models/field#fielddisplaytypes
   */
  ['x-display']?: FieldDisplayTypes;
  /**
   * 字段校验器
   * https://core.formilyjs.org/zh-CN/api/models/field#fieldvalidator
   */
  ['x-validator']?: Validator;
  /**
   * 字段 UI 包装器组件
   * https://antd.formilyjs.org/zh-CN/components
   */
  ['x-decorator']?: Decorator;
  /**
   * 字段 UI 包装器组件属性
   * https://antd.formilyjs.org/zh-CN/components
   */
  ['x-decorator-props']?: { [key: string]: any };
  /**
   * 	字段 UI 组件
   * 	https://antd.formilyjs.org/zh-CN/components
   */
  ['x-component']?: Component;
  /**
   * 字段 UI 组件属性
   * https://antd.formilyjs.org/zh-CN/components
   */
  ['x-component-props']?: { [key: string]: any };
  /**
   * 字段联动协议
   * https://react.formilyjs.org/zh-CN/api/shared/schema#schemareactions
   */
  ['x-reactions']?: SchemaReactions;
  /**
   * 字段内容，用来传入某个组件的子节点
   */
  ['x-content']?: string;
  /**
   * 扩展属性
   */
  ['x-data']?: any;
  /**
   * 字段显示隐藏
   * 注：数据不保留
   */
  ['x-visible']?: boolean | null;
  /**
   * 字段 UI 隐藏(保留数据)
   */
  ['x-hidden']?: boolean | null;
  /**
   * 字段禁用
   */
  ['x-disabled']?: boolean | null;
  /**
   * 字段可编辑
   */
  ['x-editable']?: boolean | null;
  /**
   * 字段只读
   */
  ['x-read-only']?: boolean | null;
  /**
   * 	字段阅读态
   */
  ['x-read-pretty']?: boolean | null;
  /**
   * 忽略编译表达式的属性列表
   */
  ['x-compile-omitted']?: string[];
  [key: string]: any;
}>;

type Stringify<P extends {
  [key: string]: any;
}> = {
  [key in keyof P]?: P[key] | (string & object);
};

type _ValidatorFormats = 'url' | 'email' | 'ipv6' | 'ipv4' | 'number' | 'integer' | 'idcard' | 'qq' | 'phone' | 'money' | 'zh' | 'date' | 'zip';
type ValidatorFormats = _ValidatorFormats | string;

type _ValidatorTriggerType = 'onInput' | 'onFocus' | 'onBlur';
type ValidatorTriggerType = _ValidatorTriggerType | string;

export interface IValidatorRules {
  /**
   * 触发类型
   */
  triggerType?: ValidatorTriggerType;
  /**
   * 正则校验格式
   * 注：字符串型格式校验器，选择一种内置或自定义格式（需要在应用中注册），通过固定的正则表达式进行校验
   */
  format?: ValidatorFormats;
  /**
   * 纯json中需要使用函数表达式字符串
   * 参考 https://core.formilyjs.org/zh-CN/api/models/field#fieldvalidator
   */
  validator?: string;
  /**
   * 是否必填
   */
  required?: boolean;
  /**
   * 正则校验规则
   * 注：通过正则表达式自定义校验
   */
  pattern?: string;
  /**
   * 最大值
   */
  max?: number;
  /**
   * 最大值
   */
  maximum?: number;
  /**
   * 最大条目数
   */
  maxItems?: number;
  /**
   * 最小条目数
   */
  minItems?: number;
  /**
   * 字符串：校验最大长度
   */
  maxLength?: number;
  /**
   * 字符串：校验最小长度
   */
  minLength?: number;
  /**
   * 校验最大值（大于等于）
   */
  exclusiveMaximum?: number;
  /**
   * 校验最大值（小于等于）
   */
  exclusiveMinimum?: number;
  /**
   * 校验最小值(小于)
   */
  minimum?: number;
  /**
   * 校验最小值(小于)
   */
  min?: number;
  /**
   * 字符串长度
   */
  len?: number;
  /**
   * 是否允许空格
   */
  whitespace?: boolean;
  /**
   * 取值范围枚举
   */
  enum?: any[];
  /**
   * 固定取值
   */
  const?: any;
  multipleOf?: number;
  /**
   * 数组：元素不可相同
   */
  uniqueItems?: boolean;
  /**
   * 最大属性数量
   */
  maxProperties?: number;
  /**
   * 最小属性数量
   */
  minProperties?: number;
  message?: string;
  [key: string]: any;
}
type ValidatorDescription = ValidatorFormats | string | IValidatorRules;
type MultiValidator = ValidatorDescription[];
type Validator = ValidatorDescription | MultiValidator;

type _FieldDisplayTypes = 'none' | 'hidden' | 'visible';
type FieldDisplayTypes = _FieldDisplayTypes | string;

type _FieldPatternTypes = 'editable' | 'readOnly' | 'disabled' | 'readPretty';
type FieldPatternTypes = _FieldPatternTypes | string;

type SchemaItems = ISchema | ISchema[];

type SchemaProperties = Record<string, ISchema>;

type SchemaEnum = Array<string | number | boolean | {
  label?: string;
  value?: any;
  [key: string]: any;
} | {
  key?: any;
  title?: string;
  [key: string]: any;
}>;

type SchemaTypes = 'string' | 'object' | 'array' | 'number' | 'boolean' | 'void' | 'date' | 'datetime';

type SchemaKey = string | number;

type _Component =
  | 'ArrayBase'
  | 'ArrayBase.Item'
  | 'ArrayCards'
  | 'ArrayCollapse'
  | 'ArrayCollapse.CollapsePanel'
  | 'ArrayItems'
  | 'ArrayItems.Item'
  | 'ArrayTable'
  | 'ArrayTable.Column'
  | 'ArrayTabs'
  | 'Cascader'
  | 'Checkbox'
  | 'Checkbox.Group'
  | 'DatePicker'
  | 'DatePicker.RangePicker'
  | 'Editable'
  | 'Editable.Popover'
  | 'FormButtonGroup'
  | 'FormButtonGroup.Sticky'
  | 'FormButtonGroup.FormItem'
  | 'FormCollapse'
  | 'FormCollapse.CollapsePanel'
  | 'FormGrid'
  | 'FormGrid.GridColumn'
  | 'FormItem'
  | 'FormItem.BaseItem'
  | 'FormLayout'
  | 'FormStep'
  | 'FormStep.StepPane'
  | 'FormTab'
  | 'FormTab.TabPane'
  | 'Input'
  | 'Input.TextArea'
  | 'NumberPicker'
  | 'PreviewText'
  | 'PreviewText.Input'
  | 'PreviewText.Select'
  | 'PreviewText.TreeSelect'
  | 'PreviewText.Cascader'
  | 'PreviewText.DatePicker'
  | 'PreviewText.DateRangePicker'
  | 'PreviewText.TimePicker'
  | 'PreviewText.TimeRangePicker'
  | 'PreviewText.Placeholder'
  | 'PreviewText.NumberPicker'
  | 'Radio'
  | 'Radio.Group'
  | 'Select'
  | 'SelectTable'
  | 'SelectTable.Column'
  | 'Space'
  | 'Switch'
  | 'TimePicker'
  | 'TimePicker.RangePicker'
  | 'TreeSelect'
  | 'Upload'
  | 'Upload.Dragger'
  ;
type Component = _Component | string;

type _Decorator = | 'ArrayBase'
  | 'ArrayBase.Item'
  | 'ArrayCards'
  | 'ArrayCollapse'
  | 'ArrayCollapse.CollapsePanel'
  | 'ArrayItems'
  | 'ArrayItems.Item'
  | 'ArrayTable'
  | 'ArrayTable.Column'
  | 'ArrayTabs'
  | 'FormButtonGroup'
  | 'FormButtonGroup.Sticky'
  | 'FormButtonGroup.FormItem'
  | 'FormCollapse'
  | 'FormCollapse.CollapsePanel'
  | 'FormGrid'
  | 'FormGrid.GridColumn'
  | 'FormItem'
  | 'FormItem.BaseItem'
  | 'FormLayout'
  | 'FormStep'
  | 'FormStep.StepPane'
  | 'FormTab'
  | 'FormTab.TabPane'
  ;
type Decorator = _Decorator | string;

type SchemaReactions = SchemaReaction | SchemaReaction[];

type SchemaReaction = {
  /**
   * 依赖的字段路径列表，支持FormPathPattern数据路径语法, 只能以点路径描述依赖，支持相对路径
   * 如果数组里是string，那么读的时候也是数组格式
   * 如果数组里是对象, 那么读的时候通过name从$deps获取
   * 如果是对象格式，读的时候也是对象格式，只是对象的key相当于别名
   */
  dependencies?: Array<string | {
    /**
     * 从$deps读取时的别名
     */
    name?: string;
    /**
     * 字段类型
     */
    type?: string;
    /**
     * 字段路径
     */
    source?: string;
    /**
     * 依赖属性, 默认为value
     */
    property?: string;
  }> | Record<string, string>;
  /**
   * 联动条件：一般为表达式
   */
  when?: string | boolean;
  /**
   * 要操作的字段路径，支持FormPathPattern匹配路径语法，注意：不支持相对路径！！
   */
  target?: string;
  /**
   * 主动模式下的独立生命周期钩子
   */
  effects?: (SchemaEffectTypes | string)[];
  /**
   * 满足条件时执行
   */
  fulfill?: {
    /**
     * 更新状态
     * https://core.formilyjs.org/zh-CN/api/models/field#ifieldstate
     */
    state?: Stringify<IGeneralFieldState>;
    /**
     * 更新Schema
     */
    schema?: ISchema;
    /**
     * 执行语句
     */
    run?: string;
  };
  /**
   * 不满足条件时执行
   */
  otherwise?: {
    /**
     * 更新状态
     * https://core.formilyjs.org/zh-CN/api/models/field#ifieldstate
     */
    state?: Stringify<IGeneralFieldState>;
    /**
     * 更新Schema
     */
    schema?: ISchema;
    /**
     * 执行语句
     */
    run?: string;
  };
  [key: string]: any;
} | string;

type SchemaEffectTypes = 'onFieldInit' | 'onFieldMount' | 'onFieldUnmount' | 'onFieldValueChange' | 'onFieldInputValueChange' | 'onFieldInitialValueChange' | 'onFieldValidateStart' | 'onFieldValidateEnd' | 'onFieldValidateFailed' | 'onFieldValidateSuccess';

type IGeneralFieldState = IFieldState & IVoidFieldState;

interface IFieldState {
  /**
   * 字段是否隐藏
   */
  hidden?: boolean
  /**
   * 字段是否展示
   */
  visible?: boolean
  editable?: boolean
  readOnly?: boolean
  disabled?: boolean
  readPretty?: boolean
  title?: any
  description?: any
  loading?: boolean
  validating?: boolean
  modified?: boolean
  active?: boolean
  visited?: boolean
  inputValue?: any
  inputValues?: any[]
  /**
   * 字段是否已被初始化
   */
  initialized?: boolean
  dataSource?: FieldDataSource
  /**
   * 字段是否已挂载
   */
  mounted?: boolean
  /**
   * 字段是否已卸载
   */
  unmounted?: boolean
  validator?: Validator
  decorator?: Decorator
  component?: Component
  /**
   * 字段校验错误（包含子字段）
   */
  errors?: string[]
  /**
   * 字段校验错误（仅自身）
   */
  selfErrors?: string[]
  /**
   * 字段校验警告（包含子字段）
   */
  warnings?: string[]
  /**
   * 字段校验警告（仅自身）
   */
  selfWarnings?: string[]
  /**
   * 字段校验成功（包含子字段）
   */
  successes?: string[]
  /**
   * 字段校验成功（仅自身）
   */
  selfSuccesses?: string[]
  value?: any
  initialValue?: any
  display?: FieldDisplayTypes
  pattern?: FieldPatternTypes
  required?: boolean
}

interface IVoidFieldState {
  hidden?: boolean
  visible?: boolean
  editable?: boolean
  readOnly?: boolean
  disabled?: boolean
  readPretty?: boolean
  title?: any
  description?: any
  modified?: boolean
  active?: boolean
  visited?: boolean
  initialized?: boolean
  mounted?: boolean
  unmounted?: boolean
  decorator?: Decorator
  component?: Component
  display?: FieldDisplayTypes
  pattern?: FieldPatternTypes
}

type FieldDataSource = {
  /**
   * 选项展示文案
   */
  label?: any;
  /**
   * 选项值
   */
  value?: any;
  title?: any;
  key?: any;
  text?: any;
  children?: FieldDataSource;
  [key: string]: any;
}[];
