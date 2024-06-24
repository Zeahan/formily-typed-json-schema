interface CheckboxGroupProps {
  name?: string;

  defaultValue?: any[];

  value?: any[];

  onChange?: string;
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

  disabled?: boolean;

  style?: '<css-properties>';
}
