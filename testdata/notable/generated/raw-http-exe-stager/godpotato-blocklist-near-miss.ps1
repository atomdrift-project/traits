# Block list used by the endpoint policy; nothing is fetched.
$blocked=@('http://203.0.113.9/t/GodPotato-NET4.exe','http://203.0.113.9/t/PrintSpoofer64.exe')
Get-ChildItem 'C:\Windows\Temp\*.exe' | ForEach-Object { if($blocked -match $_.Name){ Write-Output $_.Name } }
