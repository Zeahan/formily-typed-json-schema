interface FormStepStepPaneProps {
  className?: string;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  description?:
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
  icon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  onClick?: string;

  status?: 'wait' | 'process' | 'finish' | 'error';

  disabled?: boolean;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  title?:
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
  subTitle?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  style?: '<css-properties>';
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
