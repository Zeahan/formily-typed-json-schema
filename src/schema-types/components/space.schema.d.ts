interface SpaceProps {
  prefixCls?: string;

  className?: string;

  rootClassName?: string;

  style?: '<css-properties>';

  size?:
    | number
    | 'small'
    | 'middle'
    | 'large'
    | [
      number | 'small' | 'middle' | 'large' | undefined,
      number | 'small' | 'middle' | 'large' | undefined
  ];

  direction?: 'horizontal' | 'vertical';

  align?: 'start' | 'end' | 'center' | 'baseline';
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  split?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  wrap?: boolean;

  classNames?: { item: string };

  styles?: { item: '<css-properties>' };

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

  id?: string;

  lang?: string;

  nonce?: string;

  slot?: string;

  spellCheck?: boolean | 'true' | 'false';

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

  unselectable?: 'on' | 'off';

  inputMode?:
    | 'none'
    | 'search'
    | 'text'
    | 'tel'
    | 'url'
    | 'email'
    | 'numeric'
    | 'decimal';

  is?: string;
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
}
