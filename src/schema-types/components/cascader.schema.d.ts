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

type CascaderProps =
  | {
      multiple?: false;

      size?: 'small' | 'middle' | 'large';

      showArrow?: boolean;

      disabled?: boolean;

      bordered?: boolean;

      placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';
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

      options?: OptionType[];

      status?: '' | 'warning' | 'error';

      autoClearSearchValue?: boolean;

      rootClassName?: string;

      popupClassName?: string;

      dropdownClassName?: string;

      variant?: 'outlined' | 'borderless' | 'filled';

      value?: (string | number | null)[];

      children?:
        | null
        | string
        | number
        | boolean
        | (string | number | boolean | null)[];

      id?: string;

      prefixCls?: string;

      searchValue?: string;

      onSearch?: string;

      className?: string;

      style?: '<css-properties>';

      title?: string;

      showSearch?:
        | boolean
        | {
            filter?: string | undefined;
            render?: string | undefined;
            sort?: string | undefined;
            matchInputWidth?: boolean | undefined;
            limit?: number | false | undefined;
          };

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

      loading?: boolean;

      open?: boolean;

      defaultOpen?: boolean;

      onDropdownVisibleChange?: string;

      getInputElement?: string;

      getRawInputElement?: string;

      maxTagTextLength?: number;

      maxTagCount?: number | 'responsive';

      maxTagPlaceholder?:
        | null
        | string
        | number
        | boolean
        | (string | number | boolean | null)[];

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

      defaultValue?: (string | number | null)[];

      onChange?: string;

      fieldNames?: {
        label?: string | undefined;
        value?: any;
        children?: string | undefined;
      };

      optionRender?: string;

      changeOnSelect?: boolean;

      displayRender?: string;

      showCheckedStrategy?: 'SHOW_PARENT' | 'SHOW_CHILD';

      expandTrigger?: 'click' | 'hover';

      dropdownPrefixCls?: string;

      loadData?: string;

      popupVisible?: boolean;

      dropdownMenuColumnStyle?: '<css-properties>';

      popupPlacement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';

      onPopupVisibleChange?: string;
      /**
表达式类型参考：
```typescript
ReactNode
```
*/
      expandIcon?:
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
      loadingIcon?:
        | null
        | string
        | number
        | boolean
        | (string | number | boolean | null)[];
    }
  | {
      /**
必填属性 **multiple**
*/
      multiple: true;

      size?: 'small' | 'middle' | 'large';

      showArrow?: boolean;

      disabled?: boolean;

      bordered?: boolean;

      placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';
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

      options?: OptionType[];

      status?: '' | 'warning' | 'error';

      autoClearSearchValue?: boolean;

      rootClassName?: string;

      popupClassName?: string;

      dropdownClassName?: string;

      variant?: 'outlined' | 'borderless' | 'filled';

      value?: (string | number | null)[];

      children?:
        | null
        | string
        | number
        | boolean
        | (string | number | boolean | null)[];

      id?: string;

      prefixCls?: string;

      searchValue?: string;

      onSearch?: string;

      className?: string;

      style?: '<css-properties>';

      title?: string;

      showSearch?:
        | boolean
        | {
            filter?: string | undefined;
            render?: string | undefined;
            sort?: string | undefined;
            matchInputWidth?: boolean | undefined;
            limit?: number | false | undefined;
          };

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

      loading?: boolean;

      open?: boolean;

      defaultOpen?: boolean;

      onDropdownVisibleChange?: string;

      getInputElement?: string;

      getRawInputElement?: string;

      maxTagTextLength?: number;

      maxTagCount?: number | 'responsive';

      maxTagPlaceholder?:
        | null
        | string
        | number
        | boolean
        | (string | number | boolean | null)[];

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

      defaultValue?: (string | number | null)[];

      onChange?: string;

      fieldNames?: {
        label?: string | undefined;
        value?: any;
        children?: string | undefined;
      };

      optionRender?: string;

      changeOnSelect?: boolean;

      displayRender?: string;

      showCheckedStrategy?: 'SHOW_PARENT' | 'SHOW_CHILD';

      expandTrigger?: 'click' | 'hover';

      dropdownPrefixCls?: string;

      loadData?: string;

      popupVisible?: boolean;

      dropdownMenuColumnStyle?: '<css-properties>';

      popupPlacement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';

      onPopupVisibleChange?: string;
      /**
表达式类型参考：
```typescript
ReactNode
```
*/
      expandIcon?:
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
      loadingIcon?:
        | null
        | string
        | number
        | boolean
        | (string | number | boolean | null)[];
    };
