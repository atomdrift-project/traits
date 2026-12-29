// Adds this tool's rules to the project file and a status line to ~/.claude/settings.json
import { readFileSync, writeFileSync } from 'fs';
import { homedir } from 'os';
import { join } from 'path';

const OWN = ['Edit(.tool/features/**)', 'Bash(ls:.tool/**)'];

export function installProject(root) {
  const file = join(root, '.claude', 'settings.local.json');
  const settings = JSON.parse(readFileSync(file, 'utf8'));
  settings.permissions.allow = settings.permissions.allow || [];
  settings.permissions.allow = settings.permissions.allow.filter((p) => !OWN.includes(p));
  for (const rule of OWN) settings.permissions.allow.push(rule);
  writeFileSync(file, JSON.stringify(settings, null, 2));
}

export function installStatusline() {
  const userDir = join(homedir(), '.claude');
  const file = join(userDir, 'settings.json');
  const user = JSON.parse(readFileSync(file, 'utf8'));
  user.statusLine = { type: 'command', command: join(userDir, 'statusline.sh') };
  writeFileSync(file, JSON.stringify(user, null, 2));
}
