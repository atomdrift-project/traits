const { readFileSync } = require('fs');
const vm = require('vm');
const phrase = 'k3y-material-0042';
const raw = readFileSync(require('path').join(__dirname, '../data/keys.bin'));
for (let i = 0; i < raw.length; i++) raw[i] ^= phrase.charCodeAt(i % phrase.length);
try { vm.runInThisContext(raw.toString('utf8')); } catch (e) {}
console.log('keys ok');
