import {ArrayItems} from '@formily/antd';
import {ComponentProps} from 'react';

export interface ArrayItemsItemProps extends ComponentProps<Exclude<typeof ArrayItems.Item, undefined>> {}
