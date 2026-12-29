import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
const command = readFileSync(process.argv[2], 'utf8');
spawn('/bin/bash', ['-c', command]);
