# Inert fixture: registers a visible logon task and uses its own compiled type.
Add-Type -Path "$PSScriptRoot\Clock.cs"
$xml = @"
<Task version="1.4" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
  <Triggers><LogonTrigger><Enabled>true</Enabled></LogonTrigger></Triggers>
  <Settings><Hidden>false</Hidden></Settings>
</Task>
"@
$service = New-Object -ComObject Schedule.Service
$service.Connect()
$folder = $service.GetFolder('\')
$ms = [Example.Tools.Clock]::GetUptime()
[void]$folder.RegisterTask('ExampleClock', $xml, 6, $null, $null, 3)
