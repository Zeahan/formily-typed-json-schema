type EditablePopoverProps = {
  title?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  content?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  onOpenChange?: string;

  style?: '<css-properties>';

  className?: string;

  rootClassName?: string;

  color?: string;

  placement?:
    | 'top'
    | 'left'
    | 'right'
    | 'bottom'
    | 'topLeft'
    | 'topRight'
    | 'bottomLeft'
    | 'bottomRight'
    | 'leftTop'
    | 'leftBottom'
    | 'rightTop'
    | 'rightBottom';

  builtinPlacements?: {};

  openClassName?: string;

  arrowPointAtCenter?: boolean;

  arrow?:
    | boolean
    | {
        arrowPointAtCenter?: boolean | undefined;
        pointAtCenter?: boolean | undefined;
      };

  autoAdjustOverflow?:
    | boolean
    | { adjustX?: 0 | 1 | undefined; adjustY?: 0 | 1 | undefined };

  getPopupContainer?: string;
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

  destroyTooltipOnHide?: boolean | { keepParent?: boolean | undefined };

  open?: boolean;

  defaultOpen?: boolean;

  afterOpenChange?: string;

  visible?: boolean;

  defaultVisible?: boolean;

  onVisibleChange?: string;

  afterVisibleChange?: string;

  onPopupAlign?: string;

  fresh?: boolean;

  mouseLeaveDelay?: number;

  mouseEnterDelay?: number;

  prefixCls?: string;

  forceRender?: boolean;

  trigger?:
    | 'hover'
    | 'focus'
    | 'click'
    | 'contextMenu'
    | ('hover' | 'focus' | 'click' | 'contextMenu')[];

  transitionName?: string;

  animation?: string;

  motion?: {
    motionName?:
      | string
      | {
          appear?: string | undefined;
          enter?: string | undefined;
          leave?: string | undefined;
          appearActive?: string | undefined;
          enterActive?: string | undefined;
          leaveActive?: string | undefined;
        }
      | undefined;
    visible?: boolean | undefined;
    motionAppear?: boolean | undefined;
    motionEnter?: boolean | undefined;
    motionLeave?: boolean | undefined;
    motionLeaveImmediately?: boolean | undefined;
    motionDeadline?: number | undefined;
    forceRender?: boolean | undefined;
    removeOnLeave?: boolean | undefined;
    leavedClassName?: string | undefined;
    eventProps?: object | undefined;
    onAppearPrepare?: string | undefined;
    onEnterPrepare?: string | undefined;
    onLeavePrepare?: string | undefined;
    onAppearStart?: string | undefined;
    onEnterStart?: string | undefined;
    onLeaveStart?: string | undefined;
    onAppearActive?: string | undefined;
    onEnterActive?: string | undefined;
    onLeaveActive?: string | undefined;
    onAppearEnd?: string | undefined;
    onEnterEnd?: string | undefined;
    onLeaveEnd?: string | undefined;
    onVisibleChanged?: string | undefined;
    internalRef?: string | { current: any } | null | undefined;
    children?: string | undefined;
  };

  overlay?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  overlayStyle?: '<css-properties>';

  overlayClassName?: string;

  getTooltipContainer?: string;

  align?: {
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

  showArrow?:
    | boolean
    | {
        className?: string | undefined;
        content?:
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
  arrowContent?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  id?: string;

  overlayInnerStyle?: '<css-properties>';

  zIndex?: number;
} & {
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
};
