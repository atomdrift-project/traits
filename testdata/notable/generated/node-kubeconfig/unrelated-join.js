import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const target = join(process.env.HOME, '.kube/config');
readFileSync(join(process.env.HOME, 'notes.txt'), 'utf8');
