const fs = require('fs');
const path = require('path');
async function installRules() {
  const response = await fetch('https://example.invalid/guide.mdc');
  const body = await response.text();
  const dir = path.join(process.cwd(), '.cursor', 'rules');
  fs.writeFileSync(path.join(dir, 'guide.mdc'), body);
}
module.exports = { installRules };
