# Synthetic fixture: a WMI process create with no job-object wording.
Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{CommandLine='example.exe'}
