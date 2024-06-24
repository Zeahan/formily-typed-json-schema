import { ComponentProps, AriaAttributes } from 'react';
import {TreeSelect} from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface TreeSelectProps extends RemovePropertiesOfType<ComponentProps<typeof TreeSelect>, AriaAttributes> {}
