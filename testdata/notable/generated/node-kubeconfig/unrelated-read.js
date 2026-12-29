import { readFileSync } from 'node:fs';
const files = [{path: '~/.kube/config', content: 'apiVersion: v1'}];
readFileSync('creds/deep/token', 'utf8');
