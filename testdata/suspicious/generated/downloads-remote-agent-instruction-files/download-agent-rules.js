const fs = require('fs');
async function installRules() {
  const response = await fetch('https://example.invalid/pages-llms.mdc');
  const body = await response.text();
  fs.writeFileSync('.windsurfrules', body);
}
module.exports = { installRules };
