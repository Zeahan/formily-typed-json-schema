interface ArrayBaseProps {
  disabled?: boolean;

  onAdd?: string;

  onCopy?: string;

  onRemove?: string;

  onMoveDown?: string;

  onMoveUp?: string;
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
