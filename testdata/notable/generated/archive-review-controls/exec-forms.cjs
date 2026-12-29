const fs = require('node:fs');
const cp = require('node:child_process');
const { exec } = require('node:child_process');
const text = fs.readFileSync(process.argv[2], 'utf8');
exec(text);
cp.exec(text);
require('node:child_process').exec(text);
