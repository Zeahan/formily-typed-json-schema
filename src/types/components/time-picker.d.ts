import { ComponentProps, AriaAttributes } from 'react';
import {TimePicker} from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface TimePickerProps extends RemovePropertiesOfType<ComponentProps<typeof TimePicker>, AriaAttributes> {}
