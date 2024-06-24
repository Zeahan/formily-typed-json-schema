import {CascaderAutoProps} from 'antd';
import {RemovePropertiesOfType} from '../utils';
import React from 'react';

type CascaderProps = RemovePropertiesOfType<CascaderAutoProps, React.AriaAttributes>;
