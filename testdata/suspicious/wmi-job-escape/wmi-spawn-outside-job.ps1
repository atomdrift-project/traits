# Synthetic fixture: WMI launch whose comment states it runs outside the
# parent job. Never run.
# The child is started through WMI so it runs outside any parent Job Object.
Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{CommandLine='example.exe'}
