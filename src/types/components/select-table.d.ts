import { ComponentProps, AriaAttributes } from 'react';
import { SelectTable } from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface SelectTableProps extends RemovePropertiesOfType<ComponentProps<typeof SelectTable>, AriaAttributes> {}
