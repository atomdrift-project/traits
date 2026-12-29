const fs = require('node:fs');
// Checks how the parent was started and reports only a status flag locally.
const parent = fs.readFileSync(`/proc/${process.ppid}/environ`, 'utf-8');
console.log(parent.includes('CI=') ? 'ci' : 'local');
