$vbc="$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\vbc.exe"
& $vbc /nologo /t:library "local.vb" /out:"local.dll"
