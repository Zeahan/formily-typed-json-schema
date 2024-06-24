import { ComponentProps, AriaAttributes } from 'react';
import {Upload} from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface UploadProps extends RemovePropertiesOfType<ComponentProps<typeof Upload>, AriaAttributes> {}
