import { ComponentProps, AriaAttributes } from 'react';
import { RemovePropertiesOfType } from '../utils';
import {RadioGroupProps as Props} from 'antd';

interface RadioGroupProps extends RemovePropertiesOfType<Props, AriaAttributes> {}
