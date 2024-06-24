interface ArrayCollapseCollapsePanelProps {
  /**
必填属性 **key**
*/
  key: string | number;
  /**
必填属性 **header**
表达式类型参考：
```typescript
ReactNode
```
*/
  header:
    | string
    | number
    | boolean
    | (string | number | boolean | null)[]
    | null;

  disabled?: boolean;

  className?: string;

  style?: '<css-properties>';

  showArrow?: boolean;

  prefixCls?: string;

  forceRender?: boolean;

  id?: string;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  extra?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  collapsible?: 'header' | 'disabled' | 'icon';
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
