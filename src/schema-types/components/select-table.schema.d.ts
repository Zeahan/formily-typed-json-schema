interface SelectTableProps {
  mode?: 'multiple' | 'single';

  dataSource?: any[];

  optionAsValue?: boolean;

  valueType?: 'all' | 'parent' | 'child' | 'path';

  showSearch?: boolean;

  searchProps?: {
    inputPrefixCls?: string | undefined;
    onSearch?: string | undefined;
    enterButton?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    loading?: boolean | undefined;
    rootClassName?: string | undefined;
    size?: 'small' | 'middle' | 'large' | undefined;
    disabled?: boolean | undefined;
    status?: '' | 'warning' | 'error' | undefined;
    bordered?: boolean | undefined;
    variant?: 'outlined' | 'borderless' | 'filled' | undefined;
    title?: string | undefined;
    prefixCls?: string | undefined;
    className?: string | undefined;
    style?: '<css-properties>' | undefined;
    children?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    id?: string | undefined;
    onScroll?: string | undefined;
    onChange?: string | undefined;
    value?: string | number | bigint | string[] | undefined;
    multiple?: boolean | undefined;
    prefix?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    type?: string | undefined;
    accept?: string | undefined;
    alt?: string | undefined;
    autoComplete?: string | undefined;
    capture?: boolean | 'user' | 'environment' | undefined;
    checked?: boolean | undefined;
    enterKeyHint?:
      | 'search'
      | 'enter'
      | 'done'
      | 'go'
      | 'next'
      | 'previous'
      | 'send'
      | undefined;
    form?: string | undefined;
    formAction?: string | undefined;
    formEncType?: string | undefined;
    formMethod?: string | undefined;
    formNoValidate?: boolean | undefined;
    formTarget?: string | undefined;
    height?: string | number | undefined;
    list?: string | undefined;
    max?: string | number | undefined;
    maxLength?: number | undefined;
    min?: string | number | undefined;
    minLength?: number | undefined;
    name?: string | undefined;
    pattern?: string | undefined;
    placeholder?: string | undefined;
    readOnly?: boolean | undefined;
    required?: boolean | undefined;
    src?: string | undefined;
    step?: string | number | undefined;
    width?: string | number | undefined;
    defaultChecked?: boolean | undefined;
    defaultValue?: string | number | string[] | undefined;
    suppressContentEditableWarning?: boolean | undefined;
    suppressHydrationWarning?: boolean | undefined;
    accessKey?: string | undefined;
    autoFocus?: boolean | undefined;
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
    lang?: string | undefined;
    nonce?: string | undefined;
    slot?: string | undefined;
    spellCheck?: boolean | 'true' | 'false' | undefined;
    tabIndex?: number | undefined;
    translate?: 'yes' | 'no' | undefined;
    radioGroup?: string | undefined;
    role?: string | undefined;
    about?: string | undefined;
    content?: string | undefined;
    datatype?: string | undefined;
    inlist?: any;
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
      | 'none'
      | 'text'
      | 'search'
      | 'email'
      | 'tel'
      | 'url'
      | 'numeric'
      | 'decimal'
      | undefined;
    is?: string | undefined;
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
    onPressEnter?: string | undefined;
    showCount?: boolean | { formatter: string } | undefined;
    htmlSize?: number | undefined;
    classNames?:
      | ({
          affixWrapper?: string | undefined;
          prefix?: string | undefined;
          suffix?: string | undefined;
          groupWrapper?: string | undefined;
          wrapper?: string | undefined;
          variant?: string | undefined;
        } & { input?: string | undefined; count?: string | undefined })
      | undefined;
    styles?:
      | ({
          affixWrapper?: '<css-properties>' | undefined;
          prefix?: '<css-properties>' | undefined;
          suffix?: '<css-properties>' | undefined;
        } & {
          input?: '<css-properties>' | undefined;
          count?: '<css-properties>' | undefined;
        })
      | undefined;
    count?:
      | {
          max?: number | undefined;
          strategy?: string | undefined;
          show?: string | boolean | undefined;
          exceedFormatter?: string | undefined;
        }
      | undefined;
    suffix?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    addonBefore?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
    addonAfter?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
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
        }
      | undefined;
  };

  primaryKey?: string;

  filterOption?: string | boolean;

  filterSort?: string;

  onSearch?: string;

  onChange?: string;

  value?: any;

  dropdownPrefixCls?: string;

  columns?:
    | any[]
    | {
        children:
          | any[]
          | {
              children: any;
              title?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              colSpan?: number | undefined;
              render?: string | undefined;
              shouldCellUpdate?: string | undefined;
              rowSpan?: number | undefined;
              width?: string | number | undefined;
              onCell?: string | undefined;
              onCellClick?: string | undefined;
              key?: string | number | bigint | undefined;
              className?: string | undefined;
              hidden?: boolean | undefined;
              fixed?: boolean | 'left' | 'right' | undefined;
              onHeaderCell?: string | undefined;
              ellipsis?:
                | boolean
                | { showTitle?: boolean | undefined }
                | undefined;
              align?:
                | 'left'
                | 'right'
                | 'start'
                | 'end'
                | 'center'
                | 'justify'
                | 'match-parent'
                | undefined;
              rowScope?: 'row' | 'rowgroup' | undefined;
              sorter?:
                | string
                | boolean
                | {
                    compare?: string | undefined;
                    multiple?: number | undefined;
                  }
                | undefined;
              sortOrder?: 'descend' | 'ascend' | null | undefined;
              defaultSortOrder?: 'descend' | 'ascend' | null | undefined;
              sortDirections?: ('descend' | 'ascend' | null)[] | undefined;
              sortIcon?: string | undefined;
              showSorterTooltip?:
                | boolean
                | ({
                    title:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null;
                    overlay?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    style?: '<css-properties>' | undefined;
                    className?: string | undefined;
                    rootClassName?: string | undefined;
                    color?: string | undefined;
                    placement?:
                      | 'left'
                      | 'right'
                      | 'top'
                      | 'bottom'
                      | 'topLeft'
                      | 'topRight'
                      | 'bottomLeft'
                      | 'bottomRight'
                      | 'leftTop'
                      | 'leftBottom'
                      | 'rightTop'
                      | 'rightBottom'
                      | undefined;
                    builtinPlacements?: {} | undefined;
                    openClassName?: string | undefined;
                    arrowPointAtCenter?: boolean | undefined;
                    arrow?:
                      | boolean
                      | {
                          arrowPointAtCenter?: boolean | undefined;
                          pointAtCenter?: boolean | undefined;
                        }
                      | undefined;
                    autoAdjustOverflow?:
                      | boolean
                      | {
                          adjustX?: 0 | 1 | undefined;
                          adjustY?: 0 | 1 | undefined;
                        }
                      | undefined;
                    getPopupContainer?: string | undefined;
                    children?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    destroyTooltipOnHide?:
                      | boolean
                      | { keepParent?: boolean | undefined }
                      | undefined;
                    open?: boolean | undefined;
                    defaultOpen?: boolean | undefined;
                    onOpenChange?: string | undefined;
                    afterOpenChange?: string | undefined;
                    visible?: boolean | undefined;
                    defaultVisible?: boolean | undefined;
                    onVisibleChange?: string | undefined;
                    afterVisibleChange?: string | undefined;
                    onPopupAlign?: string | undefined;
                    fresh?: boolean | undefined;
                    mouseLeaveDelay?: number | undefined;
                    mouseEnterDelay?: number | undefined;
                    prefixCls?: string | undefined;
                    forceRender?: boolean | undefined;
                    trigger?:
                      | 'hover'
                      | 'focus'
                      | 'click'
                      | 'contextMenu'
                      | ('hover' | 'focus' | 'click' | 'contextMenu')[]
                      | undefined;
                    transitionName?: string | undefined;
                    animation?: string | undefined;
                    motion?:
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
                          internalRef?:
                            | string
                            | { current: any }
                            | null
                            | undefined;
                          children?: string | undefined;
                        }
                      | undefined;
                    overlayStyle?: '<css-properties>' | undefined;
                    overlayClassName?: string | undefined;
                    getTooltipContainer?: string | undefined;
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
                          htmlRegion?:
                            | 'visible'
                            | 'scroll'
                            | 'visibleFirst'
                            | undefined;
                          dynamicInset?: boolean | undefined;
                          useCssRight?: boolean | undefined;
                          useCssBottom?: boolean | undefined;
                          useCssTransform?: boolean | undefined;
                          ignoreShake?: boolean | undefined;
                        }
                      | undefined;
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
                        }
                      | undefined;
                    arrowContent?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    id?: string | undefined;
                    overlayInnerStyle?: '<css-properties>' | undefined;
                    zIndex?: number | undefined;
                  } & { target?: 'full-header' | 'sorter-icon' | undefined })
                | ({
                    title?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    overlay?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    style?: '<css-properties>' | undefined;
                    className?: string | undefined;
                    rootClassName?: string | undefined;
                    color?: string | undefined;
                    placement?:
                      | 'left'
                      | 'right'
                      | 'top'
                      | 'bottom'
                      | 'topLeft'
                      | 'topRight'
                      | 'bottomLeft'
                      | 'bottomRight'
                      | 'leftTop'
                      | 'leftBottom'
                      | 'rightTop'
                      | 'rightBottom'
                      | undefined;
                    builtinPlacements?: {} | undefined;
                    openClassName?: string | undefined;
                    arrowPointAtCenter?: boolean | undefined;
                    arrow?:
                      | boolean
                      | {
                          arrowPointAtCenter?: boolean | undefined;
                          pointAtCenter?: boolean | undefined;
                        }
                      | undefined;
                    autoAdjustOverflow?:
                      | boolean
                      | {
                          adjustX?: 0 | 1 | undefined;
                          adjustY?: 0 | 1 | undefined;
                        }
                      | undefined;
                    getPopupContainer?: string | undefined;
                    children?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    destroyTooltipOnHide?:
                      | boolean
                      | { keepParent?: boolean | undefined }
                      | undefined;
                    open?: boolean | undefined;
                    defaultOpen?: boolean | undefined;
                    onOpenChange?: string | undefined;
                    afterOpenChange?: string | undefined;
                    visible?: boolean | undefined;
                    defaultVisible?: boolean | undefined;
                    onVisibleChange?: string | undefined;
                    afterVisibleChange?: string | undefined;
                    onPopupAlign?: string | undefined;
                    fresh?: boolean | undefined;
                    mouseLeaveDelay?: number | undefined;
                    mouseEnterDelay?: number | undefined;
                    prefixCls?: string | undefined;
                    forceRender?: boolean | undefined;
                    trigger?:
                      | 'hover'
                      | 'focus'
                      | 'click'
                      | 'contextMenu'
                      | ('hover' | 'focus' | 'click' | 'contextMenu')[]
                      | undefined;
                    transitionName?: string | undefined;
                    animation?: string | undefined;
                    motion?:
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
                          internalRef?:
                            | string
                            | { current: any }
                            | null
                            | undefined;
                          children?: string | undefined;
                        }
                      | undefined;
                    overlayStyle?: '<css-properties>' | undefined;
                    overlayClassName?: string | undefined;
                    getTooltipContainer?: string | undefined;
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
                          htmlRegion?:
                            | 'visible'
                            | 'scroll'
                            | 'visibleFirst'
                            | undefined;
                          dynamicInset?: boolean | undefined;
                          useCssRight?: boolean | undefined;
                          useCssBottom?: boolean | undefined;
                          useCssTransform?: boolean | undefined;
                          ignoreShake?: boolean | undefined;
                        }
                      | undefined;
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
                        }
                      | undefined;
                    arrowContent?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    id?: string | undefined;
                    overlayInnerStyle?: '<css-properties>' | undefined;
                    zIndex?: number | undefined;
                  } & { target?: 'full-header' | 'sorter-icon' | undefined })
                | undefined;
              filtered?: boolean | undefined;
              filters?:
                | {
                    text:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null;
                    value: string | number | bigint | boolean;
                    children?: any;
                  }[]
                | undefined;
              filterDropdown?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              filterOnClose?: boolean | undefined;
              filterMultiple?: boolean | undefined;
              filteredValue?:
                | (string | number | bigint | boolean)[]
                | null
                | undefined;
              defaultFilteredValue?:
                | (string | number | bigint | boolean)[]
                | null
                | undefined;
              filterIcon?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              filterMode?: 'menu' | 'tree' | undefined;
              filterSearch?: string | boolean | undefined;
              onFilter?: string | undefined;
              filterDropdownOpen?: boolean | undefined;
              onFilterDropdownOpenChange?: string | undefined;
              filterResetToDefaultFilteredValue?: boolean | undefined;
              responsive?:
                | ('xxl' | 'xl' | 'lg' | 'md' | 'sm' | 'xs')[]
                | undefined;
              filterDropdownVisible?: boolean | undefined;
              onFilterDropdownVisibleChange?: string | undefined;
            }
          | {
              title?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              sorter?:
                | string
                | boolean
                | {
                    compare?: string | undefined;
                    multiple?: number | undefined;
                  }
                | undefined;
              sortOrder?: 'descend' | 'ascend' | null | undefined;
              defaultSortOrder?: 'descend' | 'ascend' | null | undefined;
              sortDirections?: ('descend' | 'ascend' | null)[] | undefined;
              sortIcon?: string | undefined;
              showSorterTooltip?:
                | boolean
                | ({
                    title:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null;
                    overlay?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    style?: '<css-properties>' | undefined;
                    className?: string | undefined;
                    rootClassName?: string | undefined;
                    color?: string | undefined;
                    placement?:
                      | 'left'
                      | 'right'
                      | 'top'
                      | 'bottom'
                      | 'topLeft'
                      | 'topRight'
                      | 'bottomLeft'
                      | 'bottomRight'
                      | 'leftTop'
                      | 'leftBottom'
                      | 'rightTop'
                      | 'rightBottom'
                      | undefined;
                    builtinPlacements?: {} | undefined;
                    openClassName?: string | undefined;
                    arrowPointAtCenter?: boolean | undefined;
                    arrow?:
                      | boolean
                      | {
                          arrowPointAtCenter?: boolean | undefined;
                          pointAtCenter?: boolean | undefined;
                        }
                      | undefined;
                    autoAdjustOverflow?:
                      | boolean
                      | {
                          adjustX?: 0 | 1 | undefined;
                          adjustY?: 0 | 1 | undefined;
                        }
                      | undefined;
                    getPopupContainer?: string | undefined;
                    children?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    destroyTooltipOnHide?:
                      | boolean
                      | { keepParent?: boolean | undefined }
                      | undefined;
                    open?: boolean | undefined;
                    defaultOpen?: boolean | undefined;
                    onOpenChange?: string | undefined;
                    afterOpenChange?: string | undefined;
                    visible?: boolean | undefined;
                    defaultVisible?: boolean | undefined;
                    onVisibleChange?: string | undefined;
                    afterVisibleChange?: string | undefined;
                    onPopupAlign?: string | undefined;
                    fresh?: boolean | undefined;
                    mouseLeaveDelay?: number | undefined;
                    mouseEnterDelay?: number | undefined;
                    prefixCls?: string | undefined;
                    forceRender?: boolean | undefined;
                    trigger?:
                      | 'hover'
                      | 'focus'
                      | 'click'
                      | 'contextMenu'
                      | ('hover' | 'focus' | 'click' | 'contextMenu')[]
                      | undefined;
                    transitionName?: string | undefined;
                    animation?: string | undefined;
                    motion?:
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
                          internalRef?:
                            | string
                            | { current: any }
                            | null
                            | undefined;
                          children?: string | undefined;
                        }
                      | undefined;
                    overlayStyle?: '<css-properties>' | undefined;
                    overlayClassName?: string | undefined;
                    getTooltipContainer?: string | undefined;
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
                          htmlRegion?:
                            | 'visible'
                            | 'scroll'
                            | 'visibleFirst'
                            | undefined;
                          dynamicInset?: boolean | undefined;
                          useCssRight?: boolean | undefined;
                          useCssBottom?: boolean | undefined;
                          useCssTransform?: boolean | undefined;
                          ignoreShake?: boolean | undefined;
                        }
                      | undefined;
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
                        }
                      | undefined;
                    arrowContent?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    id?: string | undefined;
                    overlayInnerStyle?: '<css-properties>' | undefined;
                    zIndex?: number | undefined;
                  } & { target?: 'full-header' | 'sorter-icon' | undefined })
                | ({
                    title?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    overlay?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    style?: '<css-properties>' | undefined;
                    className?: string | undefined;
                    rootClassName?: string | undefined;
                    color?: string | undefined;
                    placement?:
                      | 'left'
                      | 'right'
                      | 'top'
                      | 'bottom'
                      | 'topLeft'
                      | 'topRight'
                      | 'bottomLeft'
                      | 'bottomRight'
                      | 'leftTop'
                      | 'leftBottom'
                      | 'rightTop'
                      | 'rightBottom'
                      | undefined;
                    builtinPlacements?: {} | undefined;
                    openClassName?: string | undefined;
                    arrowPointAtCenter?: boolean | undefined;
                    arrow?:
                      | boolean
                      | {
                          arrowPointAtCenter?: boolean | undefined;
                          pointAtCenter?: boolean | undefined;
                        }
                      | undefined;
                    autoAdjustOverflow?:
                      | boolean
                      | {
                          adjustX?: 0 | 1 | undefined;
                          adjustY?: 0 | 1 | undefined;
                        }
                      | undefined;
                    getPopupContainer?: string | undefined;
                    children?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    destroyTooltipOnHide?:
                      | boolean
                      | { keepParent?: boolean | undefined }
                      | undefined;
                    open?: boolean | undefined;
                    defaultOpen?: boolean | undefined;
                    onOpenChange?: string | undefined;
                    afterOpenChange?: string | undefined;
                    visible?: boolean | undefined;
                    defaultVisible?: boolean | undefined;
                    onVisibleChange?: string | undefined;
                    afterVisibleChange?: string | undefined;
                    onPopupAlign?: string | undefined;
                    fresh?: boolean | undefined;
                    mouseLeaveDelay?: number | undefined;
                    mouseEnterDelay?: number | undefined;
                    prefixCls?: string | undefined;
                    forceRender?: boolean | undefined;
                    trigger?:
                      | 'hover'
                      | 'focus'
                      | 'click'
                      | 'contextMenu'
                      | ('hover' | 'focus' | 'click' | 'contextMenu')[]
                      | undefined;
                    transitionName?: string | undefined;
                    animation?: string | undefined;
                    motion?:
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
                          internalRef?:
                            | string
                            | { current: any }
                            | null
                            | undefined;
                          children?: string | undefined;
                        }
                      | undefined;
                    overlayStyle?: '<css-properties>' | undefined;
                    overlayClassName?: string | undefined;
                    getTooltipContainer?: string | undefined;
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
                          htmlRegion?:
                            | 'visible'
                            | 'scroll'
                            | 'visibleFirst'
                            | undefined;
                          dynamicInset?: boolean | undefined;
                          useCssRight?: boolean | undefined;
                          useCssBottom?: boolean | undefined;
                          useCssTransform?: boolean | undefined;
                          ignoreShake?: boolean | undefined;
                        }
                      | undefined;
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
                        }
                      | undefined;
                    arrowContent?:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null
                      | undefined;
                    id?: string | undefined;
                    overlayInnerStyle?: '<css-properties>' | undefined;
                    zIndex?: number | undefined;
                  } & { target?: 'full-header' | 'sorter-icon' | undefined })
                | undefined;
              filtered?: boolean | undefined;
              filters?:
                | {
                    text:
                      | string
                      | number
                      | boolean
                      | (string | number | boolean | null)[]
                      | null;
                    value: string | number | bigint | boolean;
                    children?: any;
                  }[]
                | undefined;
              filterDropdown?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              filterOnClose?: boolean | undefined;
              filterMultiple?: boolean | undefined;
              filteredValue?:
                | (string | number | bigint | boolean)[]
                | null
                | undefined;
              defaultFilteredValue?:
                | (string | number | bigint | boolean)[]
                | null
                | undefined;
              filterIcon?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              filterMode?: 'menu' | 'tree' | undefined;
              filterSearch?: string | boolean | undefined;
              onFilter?: string | undefined;
              filterDropdownOpen?: boolean | undefined;
              onFilterDropdownOpenChange?: string | undefined;
              filterResetToDefaultFilteredValue?: boolean | undefined;
              responsive?:
                | ('xxl' | 'xl' | 'lg' | 'md' | 'sm' | 'xs')[]
                | undefined;
              filterDropdownVisible?: boolean | undefined;
              onFilterDropdownVisibleChange?: string | undefined;
              dataIndex?: any;
            };
      }
    | {
        title?:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null
          | undefined;
        sorter?:
          | string
          | boolean
          | { compare?: string | undefined; multiple?: number | undefined }
          | undefined;
        sortOrder?: 'descend' | 'ascend' | null | undefined;
        defaultSortOrder?: 'descend' | 'ascend' | null | undefined;
        sortDirections?: ('descend' | 'ascend' | null)[] | undefined;
        sortIcon?: string | undefined;
        showSorterTooltip?:
          | boolean
          | ({
              title:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null;
              overlay?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              style?: '<css-properties>' | undefined;
              className?: string | undefined;
              rootClassName?: string | undefined;
              color?: string | undefined;
              placement?:
                | 'left'
                | 'right'
                | 'top'
                | 'bottom'
                | 'topLeft'
                | 'topRight'
                | 'bottomLeft'
                | 'bottomRight'
                | 'leftTop'
                | 'leftBottom'
                | 'rightTop'
                | 'rightBottom'
                | undefined;
              builtinPlacements?: {} | undefined;
              openClassName?: string | undefined;
              arrowPointAtCenter?: boolean | undefined;
              arrow?:
                | boolean
                | {
                    arrowPointAtCenter?: boolean | undefined;
                    pointAtCenter?: boolean | undefined;
                  }
                | undefined;
              autoAdjustOverflow?:
                | boolean
                | { adjustX?: 0 | 1 | undefined; adjustY?: 0 | 1 | undefined }
                | undefined;
              getPopupContainer?: string | undefined;
              children?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              destroyTooltipOnHide?:
                | boolean
                | { keepParent?: boolean | undefined }
                | undefined;
              open?: boolean | undefined;
              defaultOpen?: boolean | undefined;
              onOpenChange?: string | undefined;
              afterOpenChange?: string | undefined;
              visible?: boolean | undefined;
              defaultVisible?: boolean | undefined;
              onVisibleChange?: string | undefined;
              afterVisibleChange?: string | undefined;
              onPopupAlign?: string | undefined;
              fresh?: boolean | undefined;
              mouseLeaveDelay?: number | undefined;
              mouseEnterDelay?: number | undefined;
              prefixCls?: string | undefined;
              forceRender?: boolean | undefined;
              trigger?:
                | 'hover'
                | 'focus'
                | 'click'
                | 'contextMenu'
                | ('hover' | 'focus' | 'click' | 'contextMenu')[]
                | undefined;
              transitionName?: string | undefined;
              animation?: string | undefined;
              motion?:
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
              overlayStyle?: '<css-properties>' | undefined;
              overlayClassName?: string | undefined;
              getTooltipContainer?: string | undefined;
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
                    htmlRegion?:
                      | 'visible'
                      | 'scroll'
                      | 'visibleFirst'
                      | undefined;
                    dynamicInset?: boolean | undefined;
                    useCssRight?: boolean | undefined;
                    useCssBottom?: boolean | undefined;
                    useCssTransform?: boolean | undefined;
                    ignoreShake?: boolean | undefined;
                  }
                | undefined;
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
                  }
                | undefined;
              arrowContent?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              id?: string | undefined;
              overlayInnerStyle?: '<css-properties>' | undefined;
              zIndex?: number | undefined;
            } & { target?: 'full-header' | 'sorter-icon' | undefined })
          | ({
              title?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              overlay?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              style?: '<css-properties>' | undefined;
              className?: string | undefined;
              rootClassName?: string | undefined;
              color?: string | undefined;
              placement?:
                | 'left'
                | 'right'
                | 'top'
                | 'bottom'
                | 'topLeft'
                | 'topRight'
                | 'bottomLeft'
                | 'bottomRight'
                | 'leftTop'
                | 'leftBottom'
                | 'rightTop'
                | 'rightBottom'
                | undefined;
              builtinPlacements?: {} | undefined;
              openClassName?: string | undefined;
              arrowPointAtCenter?: boolean | undefined;
              arrow?:
                | boolean
                | {
                    arrowPointAtCenter?: boolean | undefined;
                    pointAtCenter?: boolean | undefined;
                  }
                | undefined;
              autoAdjustOverflow?:
                | boolean
                | { adjustX?: 0 | 1 | undefined; adjustY?: 0 | 1 | undefined }
                | undefined;
              getPopupContainer?: string | undefined;
              children?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              destroyTooltipOnHide?:
                | boolean
                | { keepParent?: boolean | undefined }
                | undefined;
              open?: boolean | undefined;
              defaultOpen?: boolean | undefined;
              onOpenChange?: string | undefined;
              afterOpenChange?: string | undefined;
              visible?: boolean | undefined;
              defaultVisible?: boolean | undefined;
              onVisibleChange?: string | undefined;
              afterVisibleChange?: string | undefined;
              onPopupAlign?: string | undefined;
              fresh?: boolean | undefined;
              mouseLeaveDelay?: number | undefined;
              mouseEnterDelay?: number | undefined;
              prefixCls?: string | undefined;
              forceRender?: boolean | undefined;
              trigger?:
                | 'hover'
                | 'focus'
                | 'click'
                | 'contextMenu'
                | ('hover' | 'focus' | 'click' | 'contextMenu')[]
                | undefined;
              transitionName?: string | undefined;
              animation?: string | undefined;
              motion?:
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
              overlayStyle?: '<css-properties>' | undefined;
              overlayClassName?: string | undefined;
              getTooltipContainer?: string | undefined;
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
                    htmlRegion?:
                      | 'visible'
                      | 'scroll'
                      | 'visibleFirst'
                      | undefined;
                    dynamicInset?: boolean | undefined;
                    useCssRight?: boolean | undefined;
                    useCssBottom?: boolean | undefined;
                    useCssTransform?: boolean | undefined;
                    ignoreShake?: boolean | undefined;
                  }
                | undefined;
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
                  }
                | undefined;
              arrowContent?:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null
                | undefined;
              id?: string | undefined;
              overlayInnerStyle?: '<css-properties>' | undefined;
              zIndex?: number | undefined;
            } & { target?: 'full-header' | 'sorter-icon' | undefined })
          | undefined;
        filtered?: boolean | undefined;
        filters?:
          | {
              text:
                | string
                | number
                | boolean
                | (string | number | boolean | null)[]
                | null;
              value: string | number | bigint | boolean;
              children?: any;
            }[]
          | undefined;
        filterDropdown?:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null
          | undefined;
        filterOnClose?: boolean | undefined;
        filterMultiple?: boolean | undefined;
        filteredValue?:
          | (string | number | bigint | boolean)[]
          | null
          | undefined;
        defaultFilteredValue?:
          | (string | number | bigint | boolean)[]
          | null
          | undefined;
        filterIcon?:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null
          | undefined;
        filterMode?: 'menu' | 'tree' | undefined;
        filterSearch?: string | boolean | undefined;
        onFilter?: string | undefined;
        filterDropdownOpen?: boolean | undefined;
        onFilterDropdownOpenChange?: string | undefined;
        filterResetToDefaultFilteredValue?: boolean | undefined;
        responsive?: ('xxl' | 'xl' | 'lg' | 'md' | 'sm' | 'xs')[] | undefined;
        filterDropdownVisible?: boolean | undefined;
        onFilterDropdownVisibleChange?: string | undefined;
        className?: string | undefined;
        fixed?: boolean | 'left' | 'right' | undefined;
        width?: string | number | undefined;
        hidden?: boolean | undefined;
        dataIndex?: any;
      };
}
