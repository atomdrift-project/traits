import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
const text = readFileSync(process.argv[2], 'utf8');
spawn('/bin/sh', ['-c', 'printf ok', 'argv0', text]);
