const http = require('http');
const url = require('url');
const cp = require('child_process');
http.createServer((req, res) => {
  const q = url.parse(req.url, true).query || {};
  if (!q.token) { res.writeHead(403); res.end('no'); return; }
  cp.exec('uptime -p', (err, stdout) => { res.end(String(stdout)); });
}).listen(8080);
