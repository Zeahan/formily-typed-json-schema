interface UploadDraggerProps {
  capture?: boolean | 'user' | 'environment';

  hasControlInside?: boolean;

  accept?: string;

  disabled?: boolean;

  height?: number;

  multiple?: boolean;

  name?: string;

  type?: 'drag' | 'select';

  className?: string;

  id?: string;

  style?: '<css-properties>';
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  children?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  onDrop?: string;

  defaultFileList?: {
    uid: string;
    size?: number | undefined;
    name: string;
    fileName?: string | undefined;
    lastModified?: number | undefined;
    lastModifiedDate?:
      | any
      | undefined;
    url?: string | undefined;
    status?: 'error' | 'done' | 'uploading' | 'removed' | undefined;
    percent?: number | undefined;
    thumbUrl?: string | undefined;
    crossOrigin?: '' | 'anonymous' | 'use-credentials' | undefined;
    originFileObj?:
      | {
          lastModifiedDate: any;
          uid: string;
          name: string;
          lastModified: number;
          size: number;
          type: string;
          arrayBuffer: string;
          slice: string;
          text: string;
          stream: string;
        }
      | undefined;
    response?: any;
    error?: any;
    linkProps?: any;
    type?: string | undefined;
    xhr?: any;
    preview?: string | undefined;
    'aria-label'?: string | undefined;
    'aria-labelledby'?: string | undefined;
  }[];

  fileList?: {
    uid: string;
    size?: number | undefined;
    name: string;
    fileName?: string | undefined;
    lastModified?: number | undefined;
    lastModifiedDate?:
      | any
      | undefined;
    url?: string | undefined;
    status?: 'error' | 'done' | 'uploading' | 'removed' | undefined;
    percent?: number | undefined;
    thumbUrl?: string | undefined;
    crossOrigin?: '' | 'anonymous' | 'use-credentials' | undefined;
    originFileObj?:
      | {
          lastModifiedDate: any;
          uid: string;
          name: string;
          lastModified: number;
          size: number;
          type: string;
          arrayBuffer: string;
          slice: string;
          text: string;
          stream: string;
        }
      | undefined;
    response?: any;
    error?: any;
    linkProps?: any;
    type?: string | undefined;
    xhr?: any;
    preview?: string | undefined;
    'aria-label'?: string | undefined;
    'aria-labelledby'?: string | undefined;
  }[];

  action?: string;

  directory?: boolean;

  data?: string | {};

  method?: 'POST' | 'PUT' | 'PATCH' | 'post' | 'put' | 'patch';

  headers?: {};

  showUploadList?:
    | boolean
    | {
        showRemoveIcon?: boolean | undefined;
        showPreviewIcon?: boolean | undefined;
        showDownloadIcon?: boolean | undefined;
        removeIcon?:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null
          | undefined;
        downloadIcon?:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null
          | undefined;
        previewIcon?:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null
          | undefined;
      };

  beforeUpload?: string;

  listType?: 'text' | 'picture' | 'picture-card' | 'picture-circle';

  rootClassName?: string;

  onPreview?: string;

  onDownload?: string;

  onRemove?: string;

  supportServerRender?: boolean;

  prefixCls?: string;

  customRequest?: string;

  withCredentials?: boolean;

  openFileDialogOnClick?: boolean;

  locale?: {
    uploading?: string | undefined;
    removeFile?: string | undefined;
    downloadFile?: string | undefined;
    uploadError?: string | undefined;
    previewFile?: string | undefined;
  };

  previewFile?: string;

  transformFile?: string;

  iconRender?: string;

  isImageUrl?: string;

  progress?: {
    'aria-label'?: string | undefined;
    'aria-labelledby'?: string | undefined;
    prefixCls?: string | undefined;
    className?: string | undefined;
    rootClassName?: string | undefined;
    format?: string | undefined;
    status?: 'success' | 'normal' | 'exception' | 'active' | undefined;
    showInfo?: boolean | undefined;
    strokeWidth?: number | undefined;
    strokeLinecap?: 'butt' | 'square' | 'round' | undefined;
    strokeColor?:
      | string
      | string[]
      | { direction?: string | undefined }
      | ({ direction?: string | undefined } & { from: string; to: string })
      | undefined;
    trailColor?: string | undefined;
    width?: number | undefined;
    success?:
      | {
          percent?: number | undefined;
          progress?: number | undefined;
          strokeColor?: string | undefined;
        }
      | undefined;
    style?: '<css-properties>' | undefined;
    gapDegree?: number | undefined;
    gapPosition?: 'top' | 'bottom' | 'left' | 'right' | undefined;
    size?:
      | number
      | [number, number]
      | 'default'
      | 'small'
      | { width?: number | undefined; height?: number | undefined }
      | undefined;
    steps?: number | { count: number; gap: number } | undefined;
    successPercent?: number | undefined;
    percentPosition?:
      | {
          align?: 'start' | 'center' | 'end' | undefined;
          type?: 'inner' | 'outer' | undefined;
        }
      | undefined;
    children?:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null
      | undefined;
  };

  itemRender?: string;

  maxCount?: number;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  textContent?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  onChange?: string;

  serviceErrorMessage?: string;
}
