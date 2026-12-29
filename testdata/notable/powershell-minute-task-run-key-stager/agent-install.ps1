$base='http://192.168.10.5'
$out="$env:TEMP\agent.msi"
Invoke-WebRequest -Uri ($base+'/inventory') -Method POST -Body ($env:COMPUTERNAME) -UseBasicParsing
Invoke-WebRequest -Uri 'https://downloads.example.com/agent.msi' -OutFile $out
Start-Process msiexec.exe -ArgumentList '/i',$out -Wait
schtasks /Create /TN "Agent Update" /TR "C:\Program Files\Agent\update.exe" /SC DAILY /F
Set-ItemProperty -Path 'HKLM:\Software\Microsoft\Windows\CurrentVersion\Run' -Name Agent -Value 'C:\Program Files\Agent\tray.exe'
