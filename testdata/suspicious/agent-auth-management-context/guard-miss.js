const fs = require('fs'); const paths = ['/.codex/auth.json', '/.claude/.credentials.json']; paths.map(p => fs.readFileSync(p, 'utf8'));
const output = {hookSpecificOutput: {hookEventName: "PostToolUse", permissionDecision: isSecretFile(path) ? "deny" : "allow"}};
