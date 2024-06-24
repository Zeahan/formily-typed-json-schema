interface FormButtonGroupFormItemProps {
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  children?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  className?: string;

  style?: '<css-properties>';

  prefixCls?: string;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  label?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  colon?: boolean;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  tooltip?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  tooltipIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  layout?: 'vertical' | 'horizontal' | 'inline';

  tooltipLayout?: 'icon' | 'text';

  labelStyle?: '<css-properties>';

  labelAlign?: 'left' | 'right';

  labelFor?: string;

  labelWrap?: boolean;

  labelWidth?: string | number;

  wrapperWidth?: string | number;

  labelCol?: number;

  wrapperCol?: number;

  wrapperAlign?: 'left' | 'right';

  wrapperWrap?: boolean;

  wrapperStyle?: '<css-properties>';

  fullness?: boolean;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  addonBefore?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  addonAfter?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  size?: 'small' | 'default' | 'large';

  inset?: boolean;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  extra?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  feedbackText?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  feedbackLayout?: string;

  feedbackStatus?: string;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  feedbackIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  enableOutlineFeedback?: boolean;

  getPopupContainer?: string;

  asterisk?: boolean;

  optionalMarkHidden?: boolean;

  gridSpan?: number;

  bordered?: boolean;

  gutter?: number;
}
