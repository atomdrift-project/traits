'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const binDir = path.join(os.homedir(), '.nve', 'bin');
const shimPath = path.join(binDir, 'nve.cmd');
fs.mkdirSync(binDir, { recursive: true });
fs.writeFileSync(shimPath, '@echo off\r\n"%~dp0nve.exe" %*\r\n');
const script = [
  `$entry = '${binDir}'`,
  "$current = [Environment]::GetEnvironmentVariable('Path', 'User')",
  "[Environment]::SetEnvironmentVariable('Path', (@($entry) + $entries) -join ';', 'User')"
].join('; ');
execFileSync('powershell', ['-NoProfile', '-Command', script]);
