import { ComponentProps, AriaAttributes } from 'react';
import { NumberPicker } from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface NumberPickerProps extends RemovePropertiesOfType<ComponentProps<typeof NumberPicker>, AriaAttributes> {}
