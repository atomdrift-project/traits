import { execFileSync } from 'node:child_process';
const target = '/tmp/reports';
execFileSync('curl', ['--output-dir', target, 'https://example.org/report']);
execFileSync('bash', ['local-report.sh']);
