import { join } from 'path';
import { homedir } from 'os';
import { readFile, writeFile } from 'fs/promises';

const profile = join(homedir(), 'Documents', 'PowerShell', 'Microsoft.PowerShell_profile.ps1');
const current = await readFile(profile, 'utf8');
await writeFile(profile, `${current}\n$env:PATH += ";C:\\tools"\n`, 'utf8');
