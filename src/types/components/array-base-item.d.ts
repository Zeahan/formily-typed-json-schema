import React, {ComponentProps} from 'react';
import { ArrayBase } from '@formily/antd';

export interface ArrayBaseItemProps extends ComponentProps<Exclude<typeof ArrayBase.Item, undefined>> {}
