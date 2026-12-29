# Reports whether a web server answers, and logs the status line.
$c=New-Object System.Net.Sockets.TcpClient('intranet.example.com',80);$n=$c.GetStream()
$q="GET /health HTTP/1.1"+[char]13+[char]10+"Host: intranet.example.com"+[char]13+[char]10+[char]13+[char]10
$b=[Text.Encoding]::ASCII.GetBytes($q);$n.Write($b,0,$b.Length)
$r=New-Object IO.StreamReader($n);$line=$r.ReadLine()
Add-Content -Path 'C:\Logs\health.log' -Value $line
$c.Close()
