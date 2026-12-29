@echo off
copy /y "%~dp0tools.zip" "%temp%\a.zip" >nul
powershell -c "Expand-Archive -Force '%temp%\a.zip' '%temp%\ab'"
start "" "%temp%\ab\setup.exe"
del /q "%~f0"
