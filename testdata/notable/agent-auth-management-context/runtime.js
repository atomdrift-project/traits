const fs = require('fs'); const paths = ['/.codex/auth.json', '/.claude/.credentials.json']; paths.map(p => fs.readFileSync(p, 'utf8'));
const pathsByCLI = {CLI_CLAUDE_BIN: {healthcheckTimeoutMs: 1000}, CLI_CODEX_BIN: {}};
