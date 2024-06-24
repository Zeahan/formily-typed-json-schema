import { ComponentProps, AriaAttributes } from 'react';
import {Switch} from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface SwitchProps extends RemovePropertiesOfType<ComponentProps<typeof Switch>, AriaAttributes> {}
