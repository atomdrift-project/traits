const src = fs.readFileSync('local.js', 'utf8');
const run = new Function(src);
run();
const digest = crypto.createHash('sha256').update(fs.readFileSync('local.js')).digest('hex');
if (digest !== expectedHash) throw Error('stale build');
