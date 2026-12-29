# Benign cleanup: removes a Startup folder Defender exclusion rather than adding one.
$startup = [Environment]::GetFolderPath('Startup')
Remove-MpPreference -ExclusionPath $startup
