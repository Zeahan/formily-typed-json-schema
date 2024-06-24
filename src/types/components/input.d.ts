import { ComponentProps, AriaAttributes } from 'react';
import { Input } from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface InputProps extends RemovePropertiesOfType<ComponentProps<typeof Input>, AriaAttributes> {}
