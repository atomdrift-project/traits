$body = (@{ jsonrpc = '2.0'; id = 1; method = 'eth_call'; params = @(@{ to = $Token; data = $Selector }, 'latest') } | ConvertTo-Json)
$hex = (Invoke-RestMethod -Uri $Rpc -Method Post -Body $body).result
Write-Output ([Convert]::ToInt64($hex.Substring(50), 16))
