interface FormButtonGroupStickyProps {
  align?:
    | '-moz-initial'
    | 'inherit'
    | 'initial'
    | 'revert'
    | 'revert-layer'
    | 'unset'
    | '-webkit-match-parent'
    | 'center'
    | 'end'
    | 'justify'
    | 'left'
    | 'match-parent'
    | 'right'
    | 'start';

  offsetTop?: number;

  offsetBottom?: number;

  bottom?: boolean;

  onChangeMode?: string;

  style?: '<css-properties>';

  className?: string;
  /**
必填属性 **children**
表达式类型参考：
```typescript
ReactNode
```
*/
  children:
    | string
    | number
    | boolean
    | (string | number | boolean | null)[]
    | null;
}
