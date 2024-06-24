interface InputTextAreaProps {
  bordered?: boolean;

  size?: 'small' | 'middle' | 'large';

  status?: '' | 'warning' | 'error';

  rootClassName?: string;

  variant?: 'outlined' | 'borderless' | 'filled';

  onResize?: string;

  value?: string | number | bigint | string[];

  autoComplete?: string;

  cols?: number;

  dirName?: string;

  disabled?: boolean;

  form?: string;

  maxLength?: number;

  minLength?: number;

  name?: string;

  placeholder?: string;

  readOnly?: boolean;

  required?: boolean;

  rows?: number;

  wrap?: string;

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
    | 'none'
    | 'search'
    | 'text'
    | 'email'
    | 'tel'
    | 'url'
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

  showCount?: boolean | { formatter: string };

  count?: {
    max?: number | undefined;
    strategy?: string | undefined;
    show?: string | boolean | undefined;
    exceedFormatter?: string | undefined;
  };

  prefixCls?: string;

  autoSize?:
    | boolean
    | { minRows?: number | undefined; maxRows?: number | undefined };

  onPressEnter?: string;

  classNames?: {
    affixWrapper?: string | undefined;
    prefix?: string | undefined;
    suffix?: string | undefined;
    groupWrapper?: string | undefined;
    wrapper?: string | undefined;
    variant?: string | undefined;
  } & { textarea?: string | undefined; count?: string | undefined };

  styles?: {
    textarea?: '<css-properties>' | undefined;
    count?: '<css-properties>' | undefined;
  };

  ref?: null | string | { current: any };

  key?: null | string | number | bigint;
}
