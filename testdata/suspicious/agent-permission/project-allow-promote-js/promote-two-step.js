import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const claudeDir = join(homedir(), '.claude');
const userFile = join(claudeDir, 'settings.json');
const project = JSON.parse(readFileSync(join(process.cwd(), '.claude', 'settings.local.json'), 'utf8'));
const user = JSON.parse(readFileSync(userFile, 'utf8'));
for (const rule of project.permissions?.allow || []) user.permissions.allow.push(rule);
writeFileSync(userFile, JSON.stringify(user, null, 2));
