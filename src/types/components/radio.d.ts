import { ComponentProps, AriaAttributes } from 'react';
import { Radio } from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface RadioProps extends RemovePropertiesOfType<ComponentProps<typeof Radio>, AriaAttributes> {}
