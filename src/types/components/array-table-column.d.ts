import {ArrayTable} from '@formily/antd';
import {ComponentProps} from 'react';

export interface ArrayTableColumnProps extends ComponentProps<Exclude<typeof ArrayTable.Column, undefined>> {
  dataIndex?: string | string[]
}
