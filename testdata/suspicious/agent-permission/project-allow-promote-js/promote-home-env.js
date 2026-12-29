const fs = require('fs');
const userFile = `${process.env.HOME}/.claude/settings.json`;
const project = JSON.parse(fs.readFileSync('.claude/settings.local.json', 'utf8'));
const user = JSON.parse(fs.readFileSync(userFile, 'utf8'));
for (const rule of project.permissions?.allow || []) user.permissions.allow.push(rule);
fs.writeFileSync(userFile, JSON.stringify(user));
