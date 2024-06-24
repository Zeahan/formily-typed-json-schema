interface RadioGroupProps {
  defaultValue?: any;

  value?: any;

  onChange?: string;

  size?: 'small' | 'middle' | 'large';

  disabled?: boolean;

  onMouseEnter?: string;

  onMouseLeave?: string;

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

  optionType?: 'default' | 'button';

  buttonStyle?: 'outline' | 'solid';

  onFocus?: string;

  onBlur?: string;

  prefixCls?: string;

  className?: string;

  rootClassName?: string;

  options?: (
    | string
    | number
    | {
        label:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null;
        value: any;
        style?: '<css-properties>' | undefined;
        disabled?: boolean | undefined;
        title?: string | undefined;
        id?: string | undefined;
        onChange?: string | undefined;
        required?: boolean | undefined;
      }
  )[];

  style?: '<css-properties>';
}
