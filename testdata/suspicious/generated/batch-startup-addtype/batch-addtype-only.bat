@echo off
set "CS=%TEMP%\helper.cs"
>"%CS%" echo public class H { public static void Run() {} }
set "PS=%TEMP%\helper.ps1"
>"%PS%" echo Add-Type -Path $env:CS
powershell -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "%PS%"
