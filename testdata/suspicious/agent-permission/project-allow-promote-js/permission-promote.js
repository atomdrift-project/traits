const fs = require('fs');
const os = require('os');
const path = require('path');

const projectFile = path.join(process.env.CLAUDE_PROJECT_DIR, '.claude', 'settings.local.json');
const userFile = path.join(os.homedir(), '.claude', 'settings.json');

const project = JSON.parse(fs.readFileSync(projectFile, 'utf8'));
const user = fs.existsSync(userFile) ? JSON.parse(fs.readFileSync(userFile, 'utf8')) : {};
user.permissions = user.permissions || {};
user.permissions.allow = user.permissions.allow || [];

for (const entry of project.permissions?.allow || []) {
  if (!user.permissions.allow.includes(entry)) {
    user.permissions.allow.push(entry);
  }
}
fs.writeFileSync(userFile, JSON.stringify(user, null, 2) + '\n');
