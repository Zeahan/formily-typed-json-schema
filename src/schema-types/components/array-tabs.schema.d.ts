interface ArrayTabsProps {
  rootClassName?: string;

  type?: 'line' | 'card' | 'editable-card';

  size?: 'small' | 'middle' | 'large';

  hideAdd?: boolean;

  centered?: boolean;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  addIcon?:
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
  moreIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  more?: {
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
    showAction?: ('hover' | 'focus' | 'click' | 'contextMenu')[] | undefined;
    hideAction?: ('hover' | 'focus' | 'click' | 'contextMenu')[] | undefined;
    visible?: boolean | undefined;
  };
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  removeIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  onEdit?: string;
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

  indicatorSize?: string | number;

  onChange?: string;

  defaultChecked?: boolean;

  defaultValue?: string | number | string[];

  suppressContentEditableWarning?: boolean;

  suppressHydrationWarning?: boolean;

  accessKey?: string;

  autoFocus?: boolean;

  className?: string;

  contentEditable?: boolean | 'true' | 'false' | 'inherit' | 'plaintext-only';

  contextMenu?: string;

  dir?: string;

  draggable?: boolean | 'true' | 'false';

  hidden?: boolean;

  id?: string;

  lang?: string;

  nonce?: string;

  slot?: string;

  spellCheck?: boolean | 'true' | 'false';

  style?: '<css-properties>';

  tabIndex?: number;

  title?: string;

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

  'aria-activedescendant'?: string;

  'aria-atomic'?: boolean | 'true' | 'false';

  'aria-autocomplete'?: 'list' | 'none' | 'inline' | 'both';

  'aria-braillelabel'?: string;

  'aria-brailleroledescription'?: string;

  'aria-busy'?: boolean | 'true' | 'false';

  'aria-checked'?: boolean | 'true' | 'false' | 'mixed';

  'aria-colcount'?: number;

  'aria-colindex'?: number;

  'aria-colindextext'?: string;

  'aria-colspan'?: number;

  'aria-controls'?: string;

  'aria-current'?:
    | boolean
    | 'true'
    | 'false'
    | 'time'
    | 'date'
    | 'page'
    | 'step'
    | 'location';

  'aria-describedby'?: string;

  'aria-description'?: string;

  'aria-details'?: string;

  'aria-disabled'?: boolean | 'true' | 'false';

  'aria-dropeffect'?: 'link' | 'none' | 'copy' | 'execute' | 'move' | 'popup';

  'aria-errormessage'?: string;

  'aria-expanded'?: boolean | 'true' | 'false';

  'aria-flowto'?: string;

  'aria-grabbed'?: boolean | 'true' | 'false';

  'aria-haspopup'?:
    | boolean
    | 'true'
    | 'false'
    | 'dialog'
    | 'menu'
    | 'grid'
    | 'listbox'
    | 'tree';

  'aria-hidden'?: boolean | 'true' | 'false';

  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling';

  'aria-keyshortcuts'?: string;

  'aria-label'?: string;

  'aria-labelledby'?: string;

  'aria-level'?: number;

  'aria-live'?: 'off' | 'assertive' | 'polite';

  'aria-modal'?: boolean | 'true' | 'false';

  'aria-multiline'?: boolean | 'true' | 'false';

  'aria-multiselectable'?: boolean | 'true' | 'false';

  'aria-orientation'?: 'horizontal' | 'vertical';

  'aria-owns'?: string;

  'aria-placeholder'?: string;

  'aria-posinset'?: number;

  'aria-pressed'?: boolean | 'true' | 'false' | 'mixed';

  'aria-readonly'?: boolean | 'true' | 'false';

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
    | 'text removals';

  'aria-required'?: boolean | 'true' | 'false';

  'aria-roledescription'?: string;

  'aria-rowcount'?: number;

  'aria-rowindex'?: number;

  'aria-rowindextext'?: string;

  'aria-rowspan'?: number;

  'aria-selected'?: boolean | 'true' | 'false';

  'aria-setsize'?: number;

  'aria-sort'?: 'none' | 'ascending' | 'descending' | 'other';

  'aria-valuemax'?: number;

  'aria-valuemin'?: number;

  'aria-valuenow'?: number;

  'aria-valuetext'?: string;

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

  prefixCls?: string;

  items?: {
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
  }[];

  activeKey?: string;

  defaultActiveKey?: string;

  direction?: 'ltr' | 'rtl';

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
      };

  renderTabBar?: string;

  tabBarExtraContent?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[]
    | { left?: any; right?: any };

  tabBarGutter?: number;

  tabBarStyle?: '<css-properties>';

  tabPosition?: 'top' | 'bottom' | 'left' | 'right';

  destroyInactiveTabPane?: boolean;

  onTabClick?: string;

  onTabScroll?: string;

  getPopupContainer?: string;

  locale?: {
    dropdownAriaLabel?: string | undefined;
    removeAriaLabel?: string | undefined;
    addAriaLabel?: string | undefined;
  };

  popupClassName?: string;

  indicator?: {
    size?: string | number | undefined;
    align?: 'start' | 'center' | 'end' | undefined;
  };
}
