$body = Get-Content ./local.ps1 -Raw
$ExecutionContext.InvokeCommand.InvokeScript($body)
