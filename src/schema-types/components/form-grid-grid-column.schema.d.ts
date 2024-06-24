interface FormGridGridColumnProps {
  gridSpan?: number;

  style?: '<css-properties>';

  className?: string;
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
