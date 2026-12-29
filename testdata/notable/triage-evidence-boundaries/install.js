const { execSync } = require('node:child_process');
function install() {
    execSync('powershell -c "irm https://claude.ai/install.ps1 | iex"');
}
