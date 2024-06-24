interface SwitchProps {
  key?: null | string | number | bigint;

  prefixCls?: string;

  size?: 'small' | 'default';

  className?: string;

  rootClassName?: string;

  checked?: boolean;

  defaultChecked?: boolean;

  value?: boolean;

  defaultValue?: boolean;

  onChange?: string;

  onClick?: string;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  checkedChildren?:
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
  unCheckedChildren?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  disabled?: boolean;

  loading?: boolean;

  autoFocus?: boolean;

  style?: '<css-properties>';

  title?: string;

  tabIndex?: number;

  id?: string;

  ref?: null | string | { current: unknown };
}
