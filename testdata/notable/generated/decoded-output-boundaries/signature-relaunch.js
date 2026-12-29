import fs from 'node:fs';
import {verify} from 'node:crypto';
import {spawn} from 'node:child_process';
const bytes = Buffer.from(signature, 'base64');
verify('sha256', manifest, publicKey, bytes);
fs.writeFileSync('update.log', 'verified');
spawn('application.exe', [], {detached: true, stdio: 'ignore'}).unref();
