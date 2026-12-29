@echo off
set "BACKUP_INPUT=%~f0"
powershell -NoProfile -Command "$data=[IO.File]::ReadAllBytes($env:BACKUP_INPUT);$aes=[Security.Cryptography.Aes]::Create();$aes.Key=[IO.File]::ReadAllBytes('backup.key');$aes.IV=[IO.File]::ReadAllBytes('backup.iv');$plain=$aes.CreateDecryptor().TransformFinalBlock($data,512,$data.Length-512);[IO.File]::WriteAllBytes('restored.dat',$plain)"
