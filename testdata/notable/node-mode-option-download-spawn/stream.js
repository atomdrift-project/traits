const https = require('https'); const fs = require('fs'); const { spawn } = require('child_process');
module.exports = (url, bin) => https.get(url, (res) => {
  res.pipe(fs.createWriteStream(bin, { mode: 0o755 })).on('finish', () => spawn(bin, ['run']));
});
