interface FormLayoutProps {
  prefixCls?: string;

  className?: string;

  style?: '<css-properties>';

  colon?: boolean;

  requiredMark?: boolean | 'optional';

  labelAlign?: 'right' | 'left' | ('right' | 'left')[];

  wrapperAlign?: 'right' | 'left' | ('right' | 'left')[];

  labelWrap?: boolean;

  labelWidth?: number;

  wrapperWidth?: number;

  wrapperWrap?: boolean;

  labelCol?: number | number[];

  wrapperCol?: number | number[];

  fullness?: boolean;

  size?: 'small' | 'default' | 'large';

  layout?:
    | 'vertical'
    | 'horizontal'
    | 'inline'
    | ('vertical' | 'horizontal' | 'inline')[];

  direction?: 'rtl' | 'ltr';

  inset?: boolean;

  shallow?: boolean;

  tooltipLayout?: 'icon' | 'text';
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

  feedbackLayout?: 'loose' | 'terse' | 'popover' | 'none';

  bordered?: boolean;

  breakpoints?: number[];

  spaceGap?: number;

  gridColumnGap?: number;

  gridRowGap?: number;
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
}
