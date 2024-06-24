interface FormStepProps {
  formStep?: {
    connect: string;
    current: number;
    allowNext: boolean;
    allowBack: boolean;
    setCurrent: string;
    submit: string;
    next: string;
    back: string;
  };

  type?: 'default' | 'navigation' | 'inline';

  className?: string;

  rootClassName?: string;

  current?: number;

  direction?: 'horizontal' | 'vertical';

  iconPrefix?: string;

  initial?: number;

  labelPlacement?: 'horizontal' | 'vertical';

  prefixCls?: string;

  progressDot?: string | boolean;

  responsive?: boolean;

  size?: 'default' | 'small';

  status?: 'wait' | 'process' | 'finish' | 'error';

  style?: '<css-properties>';

  percent?: number;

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

  items?: {
    className?: string | undefined;
    description?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    icon?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    onClick?: string | undefined;
    status?: 'wait' | 'process' | 'finish' | 'error' | undefined;
    disabled?: boolean | undefined;
    title?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    subTitle?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    style?: '<css-properties>' | undefined;
  }[];
}
