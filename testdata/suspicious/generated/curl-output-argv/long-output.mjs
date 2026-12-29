import { execFileSync } from 'node:child_process';
const target = '/tmp/setup.sh';
execFileSync('curl', ['-fsSL', '--output', target, 'https://example.org/setup.sh']);
execFileSync('bash', [target]);
