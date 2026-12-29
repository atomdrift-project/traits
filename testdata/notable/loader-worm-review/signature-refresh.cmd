@echo off
"%ProgramFiles%\Windows Defender\MpCmdRun.exe" -RemoveDefinitions -DynamicSignatures
"%ProgramFiles%\Windows Defender\MpCmdRun.exe" -SignatureUpdate
curl.exe -fsSL "https://intranet.example.com/reports/latest.csv" -o "%TEMP%\latest.csv"
