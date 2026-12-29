$thisFile = $PSCommandPath
$script:INDEX_PATH = Join-Path $env:TEMP "index.json"
Remove-Item $script:INDEX_PATH -Force
