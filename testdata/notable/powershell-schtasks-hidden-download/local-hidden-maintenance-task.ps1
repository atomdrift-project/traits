$script = 'C:\Tools\maintenance\cleanup.ps1'
schtasks.exe /create /sc hourly /tn "Maintenance Cleanup" /tr "powershell.exe -WindowStyle Hidden -ExecutionPolicy Bypass -File $script" /f
Write-Output "Scheduled maintenance task created"
