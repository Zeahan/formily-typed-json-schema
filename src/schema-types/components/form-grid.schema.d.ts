interface FormGridProps {
  grid?: {
    options: {
      maxRows?: number | undefined;
      maxColumns?: number | number[] | undefined;
      minColumns?: number | number[] | undefined;
      maxWidth?: number | number[] | undefined;
      minWidth?: number | number[] | undefined;
      breakpoints?: number[] | undefined;
      columnGap?: number | undefined;
      rowGap?: number | undefined;
      colWrap?: boolean | undefined;
      strictAutoFit?: boolean | undefined;
      shouldVisible?: string | undefined;
      onDigest?: string | undefined;
      onInitialized?: string | undefined;
    };
    width: number;
    height: number;
    /**
     表达式类型参考：
     ```typescript
     Container extends HTMLElement
     ```
     */
    container: any;
    children: {
      index?: number | undefined;
      visible?: boolean | undefined;
      column?: number | undefined;
      shadowColumn?: number | undefined;
      row?: number | undefined;
      shadowRow?: number | undefined;
      span?: number | undefined;
      originSpan?: number | undefined;
      element?: {} | undefined;
    }[];
    childTotalColumns: number;
    shadowChildTotalColumns: number;
    childOriginTotalColumns: number;
    shadowChildOriginTotalColumns: number;
    ready: boolean;
    breakpoints: number[];
    breakpoint: number;
    maxWidth: number;
    minWidth: number;
    maxColumns: number;
    maxRows: number;
    minColumns: number;
    rowGap: number;
    columnGap: number;
    colWrap: boolean;
    columns: number;
    rows: number;
    shadowRows: number;
    templateColumns: string;
    gap: string;
    childSize: number;
    fullnessLastColumn: boolean;
    connect: string;
  };

  prefixCls?: string;

  className?: string;

  style?: '<css-properties>';

  maxRows?: number;

  maxColumns?: number | number[];

  minColumns?: number | number[];

  maxWidth?: number | number[];

  minWidth?: number | number[];

  breakpoints?: number[];

  columnGap?: number;

  rowGap?: number;

  colWrap?: boolean;

  strictAutoFit?: boolean;

  shouldVisible?: string;

  onDigest?: string;

  onInitialized?: string;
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
