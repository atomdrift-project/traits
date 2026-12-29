import { readFileSync } from 'node:fs';
const target = process.env.USERPROFILE + '\\.kube\\config';
readFileSync(target, 'utf8');
