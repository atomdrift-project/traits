$settings = Get-WmiObject -Class Win32_TSGeneralSetting -Namespace root\cimv2\terminalservices
$settings.SetUserAuthenticationRequired(1)
