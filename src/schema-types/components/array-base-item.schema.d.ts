interface ArrayBaseItemProps {
  /**
必填属性 **index**
*/
  index: number;
  /**
必填属性 **record**
*/
  record: string | {};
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
