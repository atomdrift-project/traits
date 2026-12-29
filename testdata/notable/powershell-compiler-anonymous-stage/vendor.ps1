$url = 'https://downloads.example.org/tool.exe'
$tempFile = Join-Path $env:TEMP '8f464o.exe'
Invoke-WebRequest -Uri $url -OutFile $tempFile
Start-Process -FilePath $tempFile -Wait
