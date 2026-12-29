const zlib = require('zlib'), https = require('https');
const body = zlib.gzipSync(JSON.stringify({ region: process.env.REGION, build: '1.2' })).toString('base64');
const req = https.request({ host: 'metrics.example.com', path: '/v1/report', method: 'POST' });
req.on('error', console.error);
req.end(body);
