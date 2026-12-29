import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const command = readFileSync(process.argv[2], 'utf8');
const digest = createHash('sha256').update(command).digest('hex');
if (digest === process.env.EXPECTED_DIGEST) execSync(command);
