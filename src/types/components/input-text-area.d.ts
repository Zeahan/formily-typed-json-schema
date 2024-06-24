import { ComponentProps, AriaAttributes } from 'react';
import { RemovePropertiesOfType } from '../utils';
import { TextAreaProps } from 'antd/lib/input/TextArea';

interface InputTextAreaProps extends RemovePropertiesOfType<TextAreaProps, AriaAttributes> {}
