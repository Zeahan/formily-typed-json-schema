interface SelectProps {
  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';

  mode?: 'multiple' | 'tags';

  status?: '' | 'warning' | 'error';

  popupClassName?: string;

  dropdownClassName?: string;

  dropdownMatchSelectWidth?: number | boolean;

  popupMatchSelectWidth?: number | boolean;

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

  fieldNames?: {
    value?: string | undefined;
    label?: string | undefined;
    groupLabel?: string | undefined;
    options?: string | undefined;
  };

  inputValue?: string;

  onSelect?: string;

  onDeselect?: string;

  filterOption?: string | boolean;

  filterSort?: string;

  optionFilterProp?: string;

  optionLabelProp?: string;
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

  options?: (
    | {
        disabled?: boolean | undefined;
        className?: string | undefined;
        title?: string | undefined;
      }
    | {
        label?:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null
          | undefined;
        value?: string | number | null | undefined;
        children?: {}[] | undefined;
        disabled?: boolean | undefined;
        className?: string | undefined;
        title?: string | undefined;
      }
  )[];

  optionRender?: string;

  defaultActiveFirstOption?: boolean;

  virtual?: boolean;

  listHeight?: number;

  listItemHeight?: number;

  labelRender?: string;

  menuItemSelectedIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  labelInValue?: boolean;

  value?: unknown;

  defaultValue?: unknown;

  maxCount?: number;

  onChange?: string;

  rootClassName?: string;

  size?: 'small' | 'middle' | 'large';

  bordered?: boolean;

  showArrow?: boolean;

  variant?: 'outlined' | 'borderless' | 'filled';

  ref?: null | string | { current: any };

  key?: null | string | number | bigint;
}
