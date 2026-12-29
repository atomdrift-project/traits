import fs from 'node:fs';
import {spawn} from 'node:child_process';
const target = 'fixture.exe';
const bytes = Buffer.from('Zml4dHVyZQ==', 'base64url');
fs.writeFileSync(target, bytes);
spawn(target, [], {detached: true, stdio: 'ignore'}).unref();
