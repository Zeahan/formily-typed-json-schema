import {ArrayCards} from '@formily/antd';
import {AriaAttributes, ComponentProps} from 'react';
import {RemovePropertiesOfType} from '../utils';

export interface ArrayCardsProps extends RemovePropertiesOfType<ComponentProps<typeof ArrayCards>, AriaAttributes> {}
