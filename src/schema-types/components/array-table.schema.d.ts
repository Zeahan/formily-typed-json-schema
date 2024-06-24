interface ArrayTableProps {
  dropdownPrefixCls?: string;

  dataSource?: any[];

  columns?:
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
        className?: string | undefined;
        sortDirections?: ('descend' | 'ascend' | null)[] | undefined;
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
              prefixCls?: string | undefined;
              id?: string | undefined;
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
              onPopupAlign?: string | undefined;
              fresh?: boolean | undefined;
              mouseLeaveDelay?: number | undefined;
              mouseEnterDelay?: number | undefined;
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
              prefixCls?: string | undefined;
              id?: string | undefined;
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
              onPopupAlign?: string | undefined;
              fresh?: boolean | undefined;
              mouseLeaveDelay?: number | undefined;
              mouseEnterDelay?: number | undefined;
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
              overlayInnerStyle?: '<css-properties>' | undefined;
              zIndex?: number | undefined;
            } & { target?: 'full-header' | 'sorter-icon' | undefined })
          | undefined;
        colSpan?: number | undefined;
        render?: string | undefined;
        shouldCellUpdate?: string | undefined;
        rowSpan?: number | undefined;
        width?: string | number | undefined;
        onCell?: string | undefined;
        onCellClick?: string | undefined;
        key?: string | number | bigint | undefined;
        hidden?: boolean | undefined;
        fixed?: boolean | 'left' | 'right' | undefined;
        onHeaderCell?: string | undefined;
        ellipsis?: boolean | { showTitle?: boolean | undefined } | undefined;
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
          | { compare?: string | undefined; multiple?: number | undefined }
          | undefined;
        sortOrder?: 'descend' | 'ascend' | null | undefined;
        defaultSortOrder?: 'descend' | 'ascend' | null | undefined;
        sortIcon?: string | undefined;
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
              prefixCls?: string | undefined;
              id?: string | undefined;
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
              onPopupAlign?: string | undefined;
              fresh?: boolean | undefined;
              mouseLeaveDelay?: number | undefined;
              mouseEnterDelay?: number | undefined;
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
              prefixCls?: string | undefined;
              id?: string | undefined;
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
              onPopupAlign?: string | undefined;
              fresh?: boolean | undefined;
              mouseLeaveDelay?: number | undefined;
              mouseEnterDelay?: number | undefined;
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
        dataIndex?: any;
      };
}
