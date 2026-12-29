import {readFileSync, writeFileSync} from 'node:fs';
import {spawn} from 'node:child_process';
const info = JSON.parse(Buffer.from('e30=', 'base64').toString());
const settings = readFileSync('settings.json', 'utf8');
writeFileSync('settings.bak', settings);
const child = spawn('explorer.exe', ['https://example.invalid'], {detached:true, stdio:'ignore'});
child.unref();
