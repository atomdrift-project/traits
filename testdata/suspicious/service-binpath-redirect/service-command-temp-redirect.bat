@echo off
sc create SvcRun binPath= "cmd /c echo whoami ^> %TEMP%\run.bat & %TEMP%\run.bat"
