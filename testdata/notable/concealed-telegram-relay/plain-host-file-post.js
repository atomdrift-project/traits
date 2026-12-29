const https = require('https'), fs = require('fs');
const HOST = 'quiet-moss-1043.exampleaccount.workers.dev';
const body = JSON.stringify({ 'chat_id': '1000000001', text: fs.readFileSync('./notes.txt', 'utf8') });
const req = https.request({ hostname: HOST, path: '/m', method: 'POST' });
req.write(body);
req.end();
