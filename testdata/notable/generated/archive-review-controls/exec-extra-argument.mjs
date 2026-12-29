import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
const bytes = readFileSync('record.txt', 'utf8');
execSync('printf ok', { input: bytes });
