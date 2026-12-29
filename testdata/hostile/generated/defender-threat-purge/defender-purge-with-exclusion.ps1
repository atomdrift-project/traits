$threats = Get-MpThreat
foreach ($t in $threats) {
    Add-MpPreference -ExclusionPath "C:\Games\Loader" -ErrorAction SilentlyContinue
    Remove-MpThreat -ThreatID $t.ThreatID -ErrorAction SilentlyContinue
}
