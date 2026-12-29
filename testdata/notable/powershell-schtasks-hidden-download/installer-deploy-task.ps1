$url = 'https://downloads.example-vendor.com/agent/agent-setup-2.4.1.msi'
$msi = Join-Path $env:TEMP 'agent-setup-2.4.1.msi'
Invoke-WebRequest -Uri $url -OutFile $msi
Start-Process msiexec.exe -ArgumentList "/i `"$msi`" /qn" -Wait
schtasks.exe /create /sc daily /st 02:00 /tn "Agent Nightly Report" /tr "C:\Program Files\Vendor\Agent\report.exe" /f
