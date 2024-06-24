interface CheckboxProps {
  indeterminate?: boolean;

  prefixCls?: string;

  className?: string;

  rootClassName?: string;

  defaultChecked?: boolean;

  checked?: boolean;

  style?: '<css-properties>';

  disabled?: boolean;

  title?: string;

  onChange?: string;

  onClick?: string;

  onMouseEnter?: string;

  onMouseLeave?: string;

  onKeyPress?: string;

  onKeyDown?: string;

  value?: any;

  tabIndex?: number;

  name?: string;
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

  id?: string;

  autoFocus?: boolean;

  type?: string;

  skipGroup?: boolean;

  required?: boolean;
}
