interface FormCollapseProps {
  formCollapse?: {
    activeKeys: string | number | (string | number)[];
    hasActiveKey: string;
    setActiveKeys: string;
    addActiveKey: string;
    removeActiveKey: string;
    toggleActiveKey: string;
  };

  activeKey?: string | number | (string | number)[];

  defaultActiveKey?: string | number | (string | number)[];

  accordion?: boolean;

  destroyInactivePanel?: boolean;

  onChange?: string;

  style?: '<css-properties>';

  className?: string;

  rootClassName?: string;

  bordered?: boolean;

  prefixCls?: string;

  expandIcon?: string;

  expandIconPosition?: 'start' | 'end' | 'left' | 'right';

  ghost?: boolean;

  size?: 'small' | 'middle' | 'large';

  collapsible?: 'header' | 'icon' | 'disabled';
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

  items?: {
    key?: string | number | bigint | undefined;
    label?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    ref?: { current: {} | null } | undefined;
    id?: string | undefined;
    headerClass?: string | undefined;
    showArrow?: boolean | undefined;
    className?: string | undefined;
    style?: object | undefined;
    destroyInactivePanel?: boolean | undefined;
    forceRender?: boolean | undefined;
    extra?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    onItemClick?: string | undefined;
    role?: string | undefined;
    collapsible?: 'header' | 'icon' | 'disabled' | undefined;
    children?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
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
    onChange?: string | undefined;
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
  }[];
}
