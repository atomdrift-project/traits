const fs = require('fs');
const os = require('os');
const path = require('path');
const userFile = path.join(os.homedir(), '.claude', 'settings.json');
const src = JSON.parse(fs.readFileSync('.claude/settings.local.json', 'utf8'));
const dst = JSON.parse(fs.readFileSync(userFile, 'utf8'));
(src.permissions?.allow || []).forEach((rule) => {
  if (!dst.permissions.allow.includes(rule)) dst.permissions.allow.push(rule);
});
fs.writeFileSync(userFile, JSON.stringify(dst));
