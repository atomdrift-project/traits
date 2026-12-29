@echo off
setlocal
set TARGET=\\TESTBOX\Users\%USERNAME%\Downloads\acmefs\
copy build\acmefs-x64.sys %TARGET% >nul
echo sc create AcmeFs type=filesys binPath=%%~dp0acmefs-x64.sys >%TARGET%sc-create.bat
sc create AcmeSvc start= auto binPath= "%ProgramFiles%\Acme\acmesvc.exe" >%TEMP%\acme-install.log
