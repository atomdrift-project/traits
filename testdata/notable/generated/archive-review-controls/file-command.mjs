import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
execSync(readFileSync(process.argv[2], 'utf8'));
