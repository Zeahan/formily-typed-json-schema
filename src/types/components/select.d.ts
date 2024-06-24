import { ComponentProps, AriaAttributes } from 'react';
import { Select } from 'antd';
import { RemovePropertiesOfType } from '../utils';

interface SelectProps extends RemovePropertiesOfType<ComponentProps<typeof Select>, AriaAttributes> {}
