import {parse} from './parser';
import path from 'node:path';

parse(
  require.resolve('../types/css-properties.d.ts'),
  'ReactCSSProperties',
  path.resolve('src/schema-types/css-properties.schema.d.ts')
);
