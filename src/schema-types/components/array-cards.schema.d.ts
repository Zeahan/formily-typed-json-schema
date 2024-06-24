interface ArrayCardsProps {
  prefixCls?: string;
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
  extra?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  bordered?: boolean;

  headStyle?: '<css-properties>';

  bodyStyle?: '<css-properties>';

  style?: '<css-properties>';

  loading?: boolean;

  hoverable?: boolean;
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

  id?: string;

  className?: string;

  rootClassName?: string;

  size?: 'small' | 'default';

  type?: 'inner';
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  cover?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  actions?: (
    | string
    | number
    | boolean
    | (string | number | boolean | null)[]
    | null
  )[];

  tabList?: {
    key: string;
    tab?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    label?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    className?: string | undefined;
    id?: string | undefined;
    style?: '<css-properties>' | undefined;
    children?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    prefixCls?: string | undefined;
    disabled?: boolean | undefined;
    forceRender?: boolean | undefined;
    closable?: boolean | undefined;
    closeIcon?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    icon?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    tabKey?: string | undefined;
    animated?: boolean | undefined;
    active?: boolean | undefined;
    destroyInactiveTabPane?: boolean | undefined;
  }[];
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  tabBarExtraContent?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  onTabChange?: string;

  activeTabKey?: string;

  defaultActiveTabKey?: string;

  tabProps?: {
    rootClassName?: string | undefined;
    type?: 'line' | 'card' | 'editable-card' | undefined;
    size?: 'small' | 'middle' | 'large' | undefined;
    hideAdd?: boolean | undefined;
    centered?: boolean | undefined;
    addIcon?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    moreIcon?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    more?:
      | ({
          icon?:
            | string
            | number
            | boolean
            | (string | number | boolean | null)[]
            | null
            | undefined;
        } & {
          autoFocus?: boolean | undefined;
          prefixCls?: string | undefined;
          getPopupContainer?: string | undefined;
          mouseEnterDelay?: number | undefined;
          mouseLeaveDelay?: number | undefined;
          onPopupAlign?: string | undefined;
          builtinPlacements?: {} | undefined;
          autoDestroy?: boolean | undefined;
          minOverlayWidthMatchTrigger?: boolean | undefined;
          arrow?: boolean | undefined;
          onVisibleChange?: string | undefined;
          onOverlayClick?: string | undefined;
          transitionName?: string | undefined;
          overlayClassName?: string | undefined;
          openClassName?: string | undefined;
          animation?: string | undefined;
          align?:
            | {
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
              }
            | undefined;
          overlayStyle?: '<css-properties>' | undefined;
          placement?:
            | 'topLeft'
            | 'top'
            | 'topRight'
            | 'bottomLeft'
            | 'bottom'
            | 'bottomRight'
            | undefined;
          placements?: {} | undefined;
          overlay?:
            | string
            | number
            | boolean
            | (string | number | boolean | null)[]
            | null
            | undefined;
          trigger?:
            | 'hover'
            | 'focus'
            | 'click'
            | 'contextMenu'
            | ('hover' | 'focus' | 'click' | 'contextMenu')[]
            | undefined;
          alignPoint?: boolean | undefined;
          showAction?:
            | ('hover' | 'focus' | 'click' | 'contextMenu')[]
            | undefined;
          hideAction?:
            | ('hover' | 'focus' | 'click' | 'contextMenu')[]
            | undefined;
          visible?: boolean | undefined;
        })
      | undefined;
    removeIcon?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    onEdit?: string | undefined;
    children?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    indicatorSize?: string | number | undefined;
    onChange?: string | undefined;
    defaultChecked?: boolean | undefined;
    defaultValue?: string | number | string[] | undefined;
    suppressContentEditableWarning?: boolean | undefined;
    suppressHydrationWarning?: boolean | undefined;
    accessKey?: string | undefined;
    autoFocus?: boolean | undefined;
    className?: string | undefined;
    contentEditable?:
      | boolean
      | 'true'
      | 'false'
      | 'inherit'
      | 'plaintext-only'
      | undefined;
    contextMenu?: string | undefined;
    dir?: string | undefined;
    draggable?: boolean | 'true' | 'false' | undefined;
    hidden?: boolean | undefined;
    id?: string | undefined;
    lang?: string | undefined;
    nonce?: string | undefined;
    slot?: string | undefined;
    spellCheck?: boolean | 'true' | 'false' | undefined;
    style?: '<css-properties>' | undefined;
    tabIndex?: number | undefined;
    title?: string | undefined;
    translate?: 'yes' | 'no' | undefined;
    radioGroup?: string | undefined;
    role?: string | undefined;
    about?: string | undefined;
    content?: string | undefined;
    datatype?: string | undefined;
    inlist?: any;
    prefix?: string | undefined;
    property?: string | undefined;
    rel?: string | undefined;
    resource?: string | undefined;
    rev?: string | undefined;
    typeof?: string | undefined;
    vocab?: string | undefined;
    autoCapitalize?: string | undefined;
    autoCorrect?: string | undefined;
    autoSave?: string | undefined;
    color?: string | undefined;
    itemProp?: string | undefined;
    itemScope?: boolean | undefined;
    itemType?: string | undefined;
    itemID?: string | undefined;
    itemRef?: string | undefined;
    results?: number | undefined;
    security?: string | undefined;
    unselectable?: 'off' | 'on' | undefined;
    inputMode?:
      | 'search'
      | 'none'
      | 'text'
      | 'email'
      | 'tel'
      | 'url'
      | 'numeric'
      | 'decimal'
      | undefined;
    is?: string | undefined;
    'aria-activedescendant'?: string | undefined;
    'aria-atomic'?: boolean | 'true' | 'false' | undefined;
    'aria-autocomplete'?: 'none' | 'list' | 'inline' | 'both' | undefined;
    'aria-braillelabel'?: string | undefined;
    'aria-brailleroledescription'?: string | undefined;
    'aria-busy'?: boolean | 'true' | 'false' | undefined;
    'aria-checked'?: boolean | 'true' | 'false' | 'mixed' | undefined;
    'aria-colcount'?: number | undefined;
    'aria-colindex'?: number | undefined;
    'aria-colindextext'?: string | undefined;
    'aria-colspan'?: number | undefined;
    'aria-controls'?: string | undefined;
    'aria-current'?:
      | boolean
      | 'true'
      | 'false'
      | 'time'
      | 'date'
      | 'page'
      | 'step'
      | 'location'
      | undefined;
    'aria-describedby'?: string | undefined;
    'aria-description'?: string | undefined;
    'aria-details'?: string | undefined;
    'aria-disabled'?: boolean | 'true' | 'false' | undefined;
    'aria-dropeffect'?:
      | 'none'
      | 'link'
      | 'copy'
      | 'execute'
      | 'move'
      | 'popup'
      | undefined;
    'aria-errormessage'?: string | undefined;
    'aria-expanded'?: boolean | 'true' | 'false' | undefined;
    'aria-flowto'?: string | undefined;
    'aria-grabbed'?: boolean | 'true' | 'false' | undefined;
    'aria-haspopup'?:
      | boolean
      | 'true'
      | 'false'
      | 'dialog'
      | 'menu'
      | 'grid'
      | 'listbox'
      | 'tree'
      | undefined;
    'aria-hidden'?: boolean | 'true' | 'false' | undefined;
    'aria-invalid'?:
      | boolean
      | 'true'
      | 'false'
      | 'grammar'
      | 'spelling'
      | undefined;
    'aria-keyshortcuts'?: string | undefined;
    'aria-label'?: string | undefined;
    'aria-labelledby'?: string | undefined;
    'aria-level'?: number | undefined;
    'aria-live'?: 'off' | 'assertive' | 'polite' | undefined;
    'aria-modal'?: boolean | 'true' | 'false' | undefined;
    'aria-multiline'?: boolean | 'true' | 'false' | undefined;
    'aria-multiselectable'?: boolean | 'true' | 'false' | undefined;
    'aria-orientation'?: 'horizontal' | 'vertical' | undefined;
    'aria-owns'?: string | undefined;
    'aria-placeholder'?: string | undefined;
    'aria-posinset'?: number | undefined;
    'aria-pressed'?: boolean | 'true' | 'false' | 'mixed' | undefined;
    'aria-readonly'?: boolean | 'true' | 'false' | undefined;
    'aria-relevant'?:
      | 'text'
      | 'additions'
      | 'additions removals'
      | 'additions text'
      | 'all'
      | 'removals'
      | 'removals additions'
      | 'removals text'
      | 'text additions'
      | 'text removals'
      | undefined;
    'aria-required'?: boolean | 'true' | 'false' | undefined;
    'aria-roledescription'?: string | undefined;
    'aria-rowcount'?: number | undefined;
    'aria-rowindex'?: number | undefined;
    'aria-rowindextext'?: string | undefined;
    'aria-rowspan'?: number | undefined;
    'aria-selected'?: boolean | 'true' | 'false' | undefined;
    'aria-setsize'?: number | undefined;
    'aria-sort'?: 'none' | 'ascending' | 'descending' | 'other' | undefined;
    'aria-valuemax'?: number | undefined;
    'aria-valuemin'?: number | undefined;
    'aria-valuenow'?: number | undefined;
    'aria-valuetext'?: string | undefined;
    dangerouslySetInnerHTML?: { __html: string | {} } | undefined;
    onCopy?: string | undefined;
    onCopyCapture?: string | undefined;
    onCut?: string | undefined;
    onCutCapture?: string | undefined;
    onPaste?: string | undefined;
    onPasteCapture?: string | undefined;
    onCompositionEnd?: string | undefined;
    onCompositionEndCapture?: string | undefined;
    onCompositionStart?: string | undefined;
    onCompositionStartCapture?: string | undefined;
    onCompositionUpdate?: string | undefined;
    onCompositionUpdateCapture?: string | undefined;
    onFocus?: string | undefined;
    onFocusCapture?: string | undefined;
    onBlur?: string | undefined;
    onBlurCapture?: string | undefined;
    onChangeCapture?: string | undefined;
    onBeforeInput?: string | undefined;
    onBeforeInputCapture?: string | undefined;
    onInput?: string | undefined;
    onInputCapture?: string | undefined;
    onReset?: string | undefined;
    onResetCapture?: string | undefined;
    onSubmit?: string | undefined;
    onSubmitCapture?: string | undefined;
    onInvalid?: string | undefined;
    onInvalidCapture?: string | undefined;
    onLoad?: string | undefined;
    onLoadCapture?: string | undefined;
    onError?: string | undefined;
    onErrorCapture?: string | undefined;
    onKeyDown?: string | undefined;
    onKeyDownCapture?: string | undefined;
    onKeyPress?: string | undefined;
    onKeyPressCapture?: string | undefined;
    onKeyUp?: string | undefined;
    onKeyUpCapture?: string | undefined;
    onAbort?: string | undefined;
    onAbortCapture?: string | undefined;
    onCanPlay?: string | undefined;
    onCanPlayCapture?: string | undefined;
    onCanPlayThrough?: string | undefined;
    onCanPlayThroughCapture?: string | undefined;
    onDurationChange?: string | undefined;
    onDurationChangeCapture?: string | undefined;
    onEmptied?: string | undefined;
    onEmptiedCapture?: string | undefined;
    onEncrypted?: string | undefined;
    onEncryptedCapture?: string | undefined;
    onEnded?: string | undefined;
    onEndedCapture?: string | undefined;
    onLoadedData?: string | undefined;
    onLoadedDataCapture?: string | undefined;
    onLoadedMetadata?: string | undefined;
    onLoadedMetadataCapture?: string | undefined;
    onLoadStart?: string | undefined;
    onLoadStartCapture?: string | undefined;
    onPause?: string | undefined;
    onPauseCapture?: string | undefined;
    onPlay?: string | undefined;
    onPlayCapture?: string | undefined;
    onPlaying?: string | undefined;
    onPlayingCapture?: string | undefined;
    onProgress?: string | undefined;
    onProgressCapture?: string | undefined;
    onRateChange?: string | undefined;
    onRateChangeCapture?: string | undefined;
    onResize?: string | undefined;
    onResizeCapture?: string | undefined;
    onSeeked?: string | undefined;
    onSeekedCapture?: string | undefined;
    onSeeking?: string | undefined;
    onSeekingCapture?: string | undefined;
    onStalled?: string | undefined;
    onStalledCapture?: string | undefined;
    onSuspend?: string | undefined;
    onSuspendCapture?: string | undefined;
    onTimeUpdate?: string | undefined;
    onTimeUpdateCapture?: string | undefined;
    onVolumeChange?: string | undefined;
    onVolumeChangeCapture?: string | undefined;
    onWaiting?: string | undefined;
    onWaitingCapture?: string | undefined;
    onAuxClick?: string | undefined;
    onAuxClickCapture?: string | undefined;
    onClick?: string | undefined;
    onClickCapture?: string | undefined;
    onContextMenu?: string | undefined;
    onContextMenuCapture?: string | undefined;
    onDoubleClick?: string | undefined;
    onDoubleClickCapture?: string | undefined;
    onDrag?: string | undefined;
    onDragCapture?: string | undefined;
    onDragEnd?: string | undefined;
    onDragEndCapture?: string | undefined;
    onDragEnter?: string | undefined;
    onDragEnterCapture?: string | undefined;
    onDragExit?: string | undefined;
    onDragExitCapture?: string | undefined;
    onDragLeave?: string | undefined;
    onDragLeaveCapture?: string | undefined;
    onDragOver?: string | undefined;
    onDragOverCapture?: string | undefined;
    onDragStart?: string | undefined;
    onDragStartCapture?: string | undefined;
    onDrop?: string | undefined;
    onDropCapture?: string | undefined;
    onMouseDown?: string | undefined;
    onMouseDownCapture?: string | undefined;
    onMouseEnter?: string | undefined;
    onMouseLeave?: string | undefined;
    onMouseMove?: string | undefined;
    onMouseMoveCapture?: string | undefined;
    onMouseOut?: string | undefined;
    onMouseOutCapture?: string | undefined;
    onMouseOver?: string | undefined;
    onMouseOverCapture?: string | undefined;
    onMouseUp?: string | undefined;
    onMouseUpCapture?: string | undefined;
    onSelect?: string | undefined;
    onSelectCapture?: string | undefined;
    onTouchCancel?: string | undefined;
    onTouchCancelCapture?: string | undefined;
    onTouchEnd?: string | undefined;
    onTouchEndCapture?: string | undefined;
    onTouchMove?: string | undefined;
    onTouchMoveCapture?: string | undefined;
    onTouchStart?: string | undefined;
    onTouchStartCapture?: string | undefined;
    onPointerDown?: string | undefined;
    onPointerDownCapture?: string | undefined;
    onPointerMove?: string | undefined;
    onPointerMoveCapture?: string | undefined;
    onPointerUp?: string | undefined;
    onPointerUpCapture?: string | undefined;
    onPointerCancel?: string | undefined;
    onPointerCancelCapture?: string | undefined;
    onPointerEnter?: string | undefined;
    onPointerLeave?: string | undefined;
    onPointerOver?: string | undefined;
    onPointerOverCapture?: string | undefined;
    onPointerOut?: string | undefined;
    onPointerOutCapture?: string | undefined;
    onGotPointerCapture?: string | undefined;
    onGotPointerCaptureCapture?: string | undefined;
    onLostPointerCapture?: string | undefined;
    onLostPointerCaptureCapture?: string | undefined;
    onScroll?: string | undefined;
    onScrollCapture?: string | undefined;
    onWheel?: string | undefined;
    onWheelCapture?: string | undefined;
    onAnimationStart?: string | undefined;
    onAnimationStartCapture?: string | undefined;
    onAnimationEnd?: string | undefined;
    onAnimationEndCapture?: string | undefined;
    onAnimationIteration?: string | undefined;
    onAnimationIterationCapture?: string | undefined;
    onTransitionEnd?: string | undefined;
    onTransitionEndCapture?: string | undefined;
    prefixCls?: string | undefined;
    items?:
      | {
          key: string;
          label:
            | string
            | number
            | boolean
            | (string | number | boolean | null)[]
            | null;
          className?: string | undefined;
          style?: '<css-properties>' | undefined;
          disabled?: boolean | undefined;
          children?:
            | string
            | number
            | boolean
            | (string | number | boolean | null)[]
            | null
            | undefined;
          forceRender?: boolean | undefined;
          closable?: boolean | undefined;
          closeIcon?:
            | string
            | number
            | boolean
            | (string | number | boolean | null)[]
            | null
            | undefined;
          icon?:
            | string
            | number
            | boolean
            | (string | number | boolean | null)[]
            | null
            | undefined;
          prefixCls?: string | undefined;
          tabKey?: string | undefined;
          id?: string | undefined;
          animated?: boolean | undefined;
          active?: boolean | undefined;
          destroyInactiveTabPane?: boolean | undefined;
        }[]
      | undefined;
    activeKey?: string | undefined;
    defaultActiveKey?: string | undefined;
    direction?: 'ltr' | 'rtl' | undefined;
    animated?:
      | boolean
      | {
          inkBar?: boolean | undefined;
          tabPane?: boolean | undefined;
          tabPaneMotion?:
            | {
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
              }
            | undefined;
        }
      | undefined;
    renderTabBar?: string | undefined;
    tabBarExtraContent?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | { left?: any; right?: any }
      | null
      | undefined;
    tabBarGutter?: number | undefined;
    tabBarStyle?: '<css-properties>' | undefined;
    tabPosition?: 'top' | 'bottom' | 'left' | 'right' | undefined;
    destroyInactiveTabPane?: boolean | undefined;
    onTabClick?: string | undefined;
    onTabScroll?: string | undefined;
    getPopupContainer?: string | undefined;
    locale?:
      | {
          dropdownAriaLabel?: string | undefined;
          removeAriaLabel?: string | undefined;
          addAriaLabel?: string | undefined;
        }
      | undefined;
    popupClassName?: string | undefined;
    indicator?:
      | {
          size?: string | number | undefined;
          align?: 'start' | 'center' | 'end' | undefined;
        }
      | undefined;
  };

  classNames?: {
    header?: string | undefined;
    body?: string | undefined;
    extra?: string | undefined;
    title?: string | undefined;
    actions?: string | undefined;
    cover?: string | undefined;
  };

  styles?: {
    header?: '<css-properties>' | undefined;
    body?: '<css-properties>' | undefined;
    extra?: '<css-properties>' | undefined;
    title?: '<css-properties>' | undefined;
    actions?: '<css-properties>' | undefined;
    cover?: '<css-properties>' | undefined;
  };

  defaultChecked?: boolean;

  defaultValue?: string | number | string[];

  suppressContentEditableWarning?: boolean;

  suppressHydrationWarning?: boolean;

  accessKey?: string;

  autoFocus?: boolean;

  contentEditable?: boolean | 'true' | 'false' | 'inherit' | 'plaintext-only';

  contextMenu?: string;

  dir?: string;

  draggable?: boolean | 'true' | 'false';

  hidden?: boolean;

  lang?: string;

  nonce?: string;

  slot?: string;

  spellCheck?: boolean | 'true' | 'false';

  tabIndex?: number;

  translate?: 'yes' | 'no';

  radioGroup?: string;

  role?: string;

  about?: string;

  content?: string;

  datatype?: string;

  inlist?: any;

  prefix?: string;

  property?: string;

  rel?: string;

  resource?: string;

  rev?: string;

  typeof?: string;

  vocab?: string;

  autoCapitalize?: string;

  autoCorrect?: string;

  autoSave?: string;

  color?: string;

  itemProp?: string;

  itemScope?: boolean;

  itemType?: string;

  itemID?: string;

  itemRef?: string;

  results?: number;

  security?: string;

  unselectable?: 'off' | 'on';

  inputMode?:
    | 'search'
    | 'none'
    | 'text'
    | 'email'
    | 'tel'
    | 'url'
    | 'numeric'
    | 'decimal';

  is?: string;

  dangerouslySetInnerHTML?: { __html: string | {} };

  onCopy?: string;

  onCopyCapture?: string;

  onCut?: string;

  onCutCapture?: string;

  onPaste?: string;

  onPasteCapture?: string;

  onCompositionEnd?: string;

  onCompositionEndCapture?: string;

  onCompositionStart?: string;

  onCompositionStartCapture?: string;

  onCompositionUpdate?: string;

  onCompositionUpdateCapture?: string;

  onFocus?: string;

  onFocusCapture?: string;

  onBlur?: string;

  onBlurCapture?: string;

  onChange?: string;

  onChangeCapture?: string;

  onBeforeInput?: string;

  onBeforeInputCapture?: string;

  onInput?: string;

  onInputCapture?: string;

  onReset?: string;

  onResetCapture?: string;

  onSubmit?: string;

  onSubmitCapture?: string;

  onInvalid?: string;

  onInvalidCapture?: string;

  onLoad?: string;

  onLoadCapture?: string;

  onError?: string;

  onErrorCapture?: string;

  onKeyDown?: string;

  onKeyDownCapture?: string;

  onKeyPress?: string;

  onKeyPressCapture?: string;

  onKeyUp?: string;

  onKeyUpCapture?: string;

  onAbort?: string;

  onAbortCapture?: string;

  onCanPlay?: string;

  onCanPlayCapture?: string;

  onCanPlayThrough?: string;

  onCanPlayThroughCapture?: string;

  onDurationChange?: string;

  onDurationChangeCapture?: string;

  onEmptied?: string;

  onEmptiedCapture?: string;

  onEncrypted?: string;

  onEncryptedCapture?: string;

  onEnded?: string;

  onEndedCapture?: string;

  onLoadedData?: string;

  onLoadedDataCapture?: string;

  onLoadedMetadata?: string;

  onLoadedMetadataCapture?: string;

  onLoadStart?: string;

  onLoadStartCapture?: string;

  onPause?: string;

  onPauseCapture?: string;

  onPlay?: string;

  onPlayCapture?: string;

  onPlaying?: string;

  onPlayingCapture?: string;

  onProgress?: string;

  onProgressCapture?: string;

  onRateChange?: string;

  onRateChangeCapture?: string;

  onResize?: string;

  onResizeCapture?: string;

  onSeeked?: string;

  onSeekedCapture?: string;

  onSeeking?: string;

  onSeekingCapture?: string;

  onStalled?: string;

  onStalledCapture?: string;

  onSuspend?: string;

  onSuspendCapture?: string;

  onTimeUpdate?: string;

  onTimeUpdateCapture?: string;

  onVolumeChange?: string;

  onVolumeChangeCapture?: string;

  onWaiting?: string;

  onWaitingCapture?: string;

  onAuxClick?: string;

  onAuxClickCapture?: string;

  onClick?: string;

  onClickCapture?: string;

  onContextMenu?: string;

  onContextMenuCapture?: string;

  onDoubleClick?: string;

  onDoubleClickCapture?: string;

  onDrag?: string;

  onDragCapture?: string;

  onDragEnd?: string;

  onDragEndCapture?: string;

  onDragEnter?: string;

  onDragEnterCapture?: string;

  onDragExit?: string;

  onDragExitCapture?: string;

  onDragLeave?: string;

  onDragLeaveCapture?: string;

  onDragOver?: string;

  onDragOverCapture?: string;

  onDragStart?: string;

  onDragStartCapture?: string;

  onDrop?: string;

  onDropCapture?: string;

  onMouseDown?: string;

  onMouseDownCapture?: string;

  onMouseEnter?: string;

  onMouseLeave?: string;

  onMouseMove?: string;

  onMouseMoveCapture?: string;

  onMouseOut?: string;

  onMouseOutCapture?: string;

  onMouseOver?: string;

  onMouseOverCapture?: string;

  onMouseUp?: string;

  onMouseUpCapture?: string;

  onSelect?: string;

  onSelectCapture?: string;

  onTouchCancel?: string;

  onTouchCancelCapture?: string;

  onTouchEnd?: string;

  onTouchEndCapture?: string;

  onTouchMove?: string;

  onTouchMoveCapture?: string;

  onTouchStart?: string;

  onTouchStartCapture?: string;

  onPointerDown?: string;

  onPointerDownCapture?: string;

  onPointerMove?: string;

  onPointerMoveCapture?: string;

  onPointerUp?: string;

  onPointerUpCapture?: string;

  onPointerCancel?: string;

  onPointerCancelCapture?: string;

  onPointerEnter?: string;

  onPointerLeave?: string;

  onPointerOver?: string;

  onPointerOverCapture?: string;

  onPointerOut?: string;

  onPointerOutCapture?: string;

  onGotPointerCapture?: string;

  onGotPointerCaptureCapture?: string;

  onLostPointerCapture?: string;

  onLostPointerCaptureCapture?: string;

  onScroll?: string;

  onScrollCapture?: string;

  onWheel?: string;

  onWheelCapture?: string;

  onAnimationStart?: string;

  onAnimationStartCapture?: string;

  onAnimationEnd?: string;

  onAnimationEndCapture?: string;

  onAnimationIteration?: string;

  onAnimationIterationCapture?: string;

  onTransitionEnd?: string;

  onTransitionEndCapture?: string;

  disabled?: boolean;

  onAdd?: string;

  onRemove?: string;

  onMoveDown?: string;

  onMoveUp?: string;
}
