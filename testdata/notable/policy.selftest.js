const fs = require('fs');
const os = require('os');
const path = require('path');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'policy-'));
const cases = [['powershell -Command Add-MpPreference -ExclusionPath C:\\', 'blocked']];
function check(ok) { console.log(ok ? 'PASS' : 'FAIL'); }
for (const [input, expected] of cases) check(classify(input) === expected);
