new Function(fs.readFileSync('local.js', 'utf8'))();
const digest = crypto.createHash('sha256').update(fs.readFileSync('local.js')).digest('hex');
if (digest !== expectedHash) throw Error('stale build');
