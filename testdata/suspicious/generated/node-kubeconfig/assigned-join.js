import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { homedir } from 'node:os';
const target = join(homedir(), '.kube', 'config');
await readFile(target, 'utf8');
