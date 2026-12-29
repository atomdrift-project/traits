import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const bytes = readFileSync('package.json');
execFileSync('git', ['hash-object', '--stdin'], { input: bytes });
