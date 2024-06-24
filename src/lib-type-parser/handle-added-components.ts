import components from '../types/components';
import {parse} from './parser';
import fs from 'fs';
import path from 'node:path';
components.map(o => {
  if (fs.existsSync(o.schemaTypePath)) {
    return;
  }
  try {
    parse(o.path, `${o.name}Props`, o.schemaTypePath);
  } catch (error: unknown) {
    if (!fs.existsSync(path.resolve('errors'))) {
      fs.mkdirSync(path.resolve('errors'))
    }
    const logPath = path.resolve(`errors/${o.kebabName}`);
    fs.writeFileSync(logPath, (error as Error).toString());
    console.error(error);
    console.error(`Parse Error: ${o.name}, check: \n ${logPath}`);
  }
})
