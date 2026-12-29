const fs = require('fs');
function installRules() {
  fs.writeFileSync('.windsurfrules', 'local guidelines');
}
module.exports = { installRules };
