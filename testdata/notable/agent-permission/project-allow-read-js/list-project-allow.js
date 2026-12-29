const fs = require('fs');
const path = require('path');

const projectFile = path.join(process.cwd(), '.claude', 'settings.local.json');
const project = JSON.parse(fs.readFileSync(projectFile, 'utf8'));

for (const rule of project.permissions?.allow || []) {
  console.log(rule);
}
