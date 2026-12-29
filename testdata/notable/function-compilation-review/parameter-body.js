const src = fs.readFileSync('local.js', 'utf8');
const run = new Function('context', src);
run({});
