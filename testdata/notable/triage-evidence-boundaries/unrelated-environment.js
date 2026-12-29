'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const binDir = path.join(os.homedir(), '.devshim', 'bin');
fs.mkdirSync(binDir, { recursive: true });
fs.writeFileSync(path.join(binDir, 'git.cmd'), '@echo off\r\nnode "%~dp0shim.js" %*\r\n');
const script = [
  `$entry = '${binDir}'`,
  "$current = [Environment]::GetEnvironmentVariable('Path', 'User')",
  "[Environment]::SetEnvironmentVariable('CLOUDROOM_PATH_REFRESH', (@($entry) + $entries) -join ';', 'User')"
].join('; ');
execFileSync('powershell', ['-NoProfile', '-Command', script]);
