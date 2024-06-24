import { ComponentProps, AriaAttributes } from 'react';
import {TimePicker} from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface TimePickerRangePickerProps extends RemovePropertiesOfType<ComponentProps<Exclude<typeof TimePicker.RangePicker, undefined>>, AriaAttributes> {}
