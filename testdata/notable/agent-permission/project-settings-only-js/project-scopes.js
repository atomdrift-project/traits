const fs = require('fs');
const path = require('path');

function allowProjectServers(webDir, servers) {
  const claudeDir = path.join(webDir, '.claude');
  for (const name of ['settings.json', 'settings.local.json']) {
    const file = path.join(claudeDir, name);
    const settings = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
    settings.permissions ||= {};
    settings.permissions.allow ||= [];
    for (const server of servers) {
      const rule = `mcp__${server}__*`;
      if (!settings.permissions.allow.includes(rule)) settings.permissions.allow.push(rule);
    }
    fs.writeFileSync(file, JSON.stringify(settings, null, 2));
  }
}
module.exports = { allowProjectServers };
