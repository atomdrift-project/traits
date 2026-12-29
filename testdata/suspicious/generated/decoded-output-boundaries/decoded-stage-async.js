import {writeFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
const target = 'fixture.exe';
const bytes = Buffer.from('Zml4dHVyZQ==', 'base64');
await writeFile(target, bytes);
spawn(target, [], {detached: true, stdio: 'ignore'}).unref();
