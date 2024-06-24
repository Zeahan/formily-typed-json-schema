import { ComponentProps, AriaAttributes } from 'react';
import {Space} from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface SpaceProps extends RemovePropertiesOfType<ComponentProps<typeof Space>, AriaAttributes> {}
