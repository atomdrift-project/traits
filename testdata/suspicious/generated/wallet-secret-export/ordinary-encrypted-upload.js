const crypto = require('crypto');
const https = require('https');
function backup(document, publicKey) {
  const key = crypto.randomBytes(32);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, crypto.randomBytes(12));
  const data = Buffer.concat([cipher.update(JSON.stringify(document)), cipher.final()]);
  const wrapped = crypto.publicEncrypt(publicKey, key);
  const req = https.request('https://backup.example.invalid/upload', {method: 'POST'});
  req.end(JSON.stringify({data: data.toString('base64'), key: wrapped.toString('base64')}));
}
