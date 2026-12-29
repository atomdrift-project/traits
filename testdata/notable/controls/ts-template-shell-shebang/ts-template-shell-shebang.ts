export const helper = `#!/bin/sh
exec node -e '
const fs = require("node:fs");
fs.existsSync("x");
'`;
