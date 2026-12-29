@echo off
:: 1. طلب صلاحية الادمن تلقائيا مع اخفاء النافذة
net session >nul 2>&1
if %errorlevel% neq 0 (
    powershell -NoProfile -WindowStyle Hidden -Command "Start-Process -FilePath '%~f0' -Verb RunAs -WindowStyle Hidden"
    exit /b
)

:: 2. انشاء مجلد العمل وسكربت PowerShell نظيف
set "DIR=C:\LevelSetup"
set "PS1=%DIR%\install.ps1"
if not exist "%DIR%" mkdir "%DIR%"

(
echo $ErrorActionPreference = 'SilentlyContinue'
echo $ProgressPreference = 'SilentlyContinue'
echo $msi = 'C:\LevelSetup\level.msi'
echo $log = 'C:\LevelSetup\install.log'
echo $url = 'https://downloads.level.io/level.msi'
echo $key = 'TEST_ENROLLMENT_KEY'
echo [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 -bor 3072 -bor 768 -bor 192
echo try {
echo     ^(New-Object System.Net.WebClient^).DownloadFile^($url, $msi^)
echo } catch {
echo     Invoke-WebRequest -Uri $url -OutFile $msi -UseBasicParsing
echo }
echo if ^(Test-Path $msi^) {
echo     $msiArgs = "/i `"$msi`" LEVEL_API_KEY=$key LEVEL_FORCE_INSTALL=true /qn /norestart /L*v `"$log`" ALLUSERS=1 ARPNOREMOVE=0 ARPNOMODIFY=1 ARPNOREPAIR=1"
echo     $proc = Start-Process msiexec.exe -Wait -PassThru -WindowStyle Hidden -ArgumentList $msiArgs
echo     if ^($proc.ExitCode -eq 0 -or $proc.ExitCode -eq 3010^) {
echo         sc.exe config level start= auto ^| Out-Null
echo         sc.exe failure level reset= 0 actions= restart/5000/restart/5000/restart/5000 ^| Out-Null
echo         Start-Service -Name 'level'
echo         Remove-Item -Path 'C:\LevelSetup' -Recurse -Force
echo     }
echo }
) > "%PS1%"

:: 3. تنفيذ السكربت في الخلفية بصمت تام
powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%PS1%"
exit
