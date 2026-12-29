import * as fs from 'node:fs';
import * as path from 'node:path';
const target: string = path.resolve(process.env.HOME, '.kube/config');
fs.readFileSync(target, 'utf8');
