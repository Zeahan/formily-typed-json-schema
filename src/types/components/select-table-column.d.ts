import { ComponentProps, AriaAttributes } from 'react';
import { RemovePropertiesOfType } from '../utils';
import {ISelectTableColumnProps} from '@formily/antd/esm/select-table';

interface SelectTableColumnProps extends RemovePropertiesOfType<ISelectTableColumnProps, AriaAttributes> {
  dataIndex?: string | string[]
}
