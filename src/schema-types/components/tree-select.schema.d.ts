// @ts-ignore
type OptionType = {
  disabled?: boolean | undefined;
  disableCheckbox?: boolean | undefined;
  label?:
    | string
    | number
    | boolean
    | (string | number | boolean | null)[]
    | null
    | undefined;
  value?: string | number | null | undefined;
  children?: OptionType[];
}

interface TreeSelectProps {
  treeLine?:
    | boolean
    | {
        showLeafIcon:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null;
      };

  switcherIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  id?: string;

  prefixCls?: string;

  searchValue?: string;

  autoClearSearchValue?: boolean;

  onSearch?: string;

  className?: string;

  style?: '<css-properties>';

  title?: string;

  showSearch?: boolean;

  tagRender?: string;

  direction?: 'ltr' | 'rtl';

  maxLength?: number;

  tabIndex?: number;

  autoFocus?: boolean;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  notFoundContent?:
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
  placeholder?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  onClear?: string;

  choiceTransitionName?: string;

  disabled?: boolean;

  loading?: boolean;

  open?: boolean;

  defaultOpen?: boolean;

  onDropdownVisibleChange?: string;

  getRawInputElement?: string;

  maxTagTextLength?: number;

  maxTagCount?: number | 'responsive';

  maxTagPlaceholder?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  tokenSeparators?: string[];

  allowClear?:
    | boolean
    | {
        clearIcon?:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null
          | undefined;
      };
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  suffixIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  clearIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  removeIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  animation?: string;

  transitionName?: string;

  dropdownStyle?: '<css-properties>';

  dropdownClassName?: string;

  dropdownMatchSelectWidth?: number | boolean;

  dropdownRender?: string;

  dropdownAlign?: {
    points?: string[] | undefined;
    _experimental?: {} | undefined;
    offset?: (string | number)[] | undefined;
    targetOffset?: (string | number)[] | undefined;
    overflow?:
      | {
          adjustX?: number | boolean | undefined;
          adjustY?: number | boolean | undefined;
          shiftX?: number | boolean | undefined;
          shiftY?: number | boolean | undefined;
        }
      | undefined;
    autoArrow?: boolean | undefined;
    htmlRegion?: 'visible' | 'scroll' | 'visibleFirst' | undefined;
    dynamicInset?: boolean | undefined;
    useCssRight?: boolean | undefined;
    useCssBottom?: boolean | undefined;
    useCssTransform?: boolean | undefined;
    ignoreShake?: boolean | undefined;
  };

  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';

  builtinPlacements?: {};

  getPopupContainer?: string;

  showAction?: ('focus' | 'click')[];

  onBlur?: string;

  onFocus?: string;

  onKeyUp?: string;

  onKeyDown?: string;

  onMouseDown?: string;

  onPopupScroll?: string;

  onInputKeyDown?: string;

  onMouseEnter?: string;

  onMouseLeave?: string;

  onClick?: string;

  value?: string | number | null | undefined;

  defaultValue?: string | number | null | undefined;

  onChange?: string;

  inputValue?: string;

  filterTreeNode?: string | boolean;

  treeNodeFilterProp?: string;

  onSelect?: string;

  onDeselect?: string;

  showCheckedStrategy?: 'SHOW_ALL' | 'SHOW_PARENT' | 'SHOW_CHILD';

  treeNodeLabelProp?: string;

  fieldNames?: {
    value?: string | undefined;
    label?: string | undefined;
    children?: string | undefined;
  };

  multiple?: boolean;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  treeCheckable?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  treeCheckStrictly?: boolean;

  labelInValue?: boolean;

  treeData?: OptionType[];

  treeDataSimpleMode?:
    | boolean
    | {
        id?: string | number | bigint | undefined;
        pId?: string | number | bigint | undefined;
        rootPId?: string | number | bigint | undefined;
      };

  loadData?: string;

  treeLoadedKeys?: (string | number | bigint)[];

  onTreeLoad?: string;

  treeDefaultExpandAll?: boolean;

  treeExpandedKeys?: (string | number | bigint)[];

  treeDefaultExpandedKeys?: (string | number | bigint)[];

  onTreeExpand?: string;

  treeExpandAction?: false | 'click' | 'doubleClick';

  virtual?: boolean;

  listHeight?: number;

  listItemHeight?: number;

  listItemScrollOffset?: number;

  treeTitleRender?: string;

  treeIcon?:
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
  children?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  size?: 'small' | 'middle' | 'large';

  popupClassName?: string;

  bordered?: boolean;

  status?: '' | 'warning' | 'error';

  rootClassName?: string;

  popupMatchSelectWidth?: number | boolean;

  showArrow?: boolean;

  variant?: 'outlined' | 'borderless' | 'filled';

  ref?: null | string | { current: any };

  key?: null | string | number | bigint;
}
