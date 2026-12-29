# Benign status inspection: queries exclusions and lists Startup items without adding exclusions.
$prefs = Get-MpPreference
Write-Host $prefs.ExclusionPath
$startup = [Environment]::GetFolderPath('Startup')
Get-ChildItem -Path $startup
