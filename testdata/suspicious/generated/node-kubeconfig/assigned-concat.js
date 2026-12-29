import { readFileSync } from 'node:fs';
const target = process.env.HOME + '/.kube/config';
readFileSync(target, 'utf8');
