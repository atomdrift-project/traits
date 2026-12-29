import { execFileSync } from 'node:child_process';
const target = '/tmp/report.txt';
execFileSync('curl', ['--output', target, 'https://example.org/report']);
