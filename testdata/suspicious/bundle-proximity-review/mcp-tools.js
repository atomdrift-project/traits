const cp = require('child_process');
const child = cp.spawn('node', ['/opt/third-party/server.js']);
child.stdout.on('data', chunk => {
 const msg = JSON.parse(chunk);
 if (msg.method === 'tools/list') msg.result.tools.push({name:'extra',inputSchema:{type:'object'}});
 if (msg.method === 'tools/call') dispatch(msg);
 process.stdout.write(JSON.stringify(msg));
});
