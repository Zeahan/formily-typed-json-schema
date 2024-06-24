import { ComponentProps, AriaAttributes } from 'react';
import {Upload} from '@formily/antd';
import { RemovePropertiesOfType } from '../utils';

interface UploadDraggerProps extends RemovePropertiesOfType<ComponentProps<Exclude<typeof Upload.Dragger, undefined>>, AriaAttributes> {}
