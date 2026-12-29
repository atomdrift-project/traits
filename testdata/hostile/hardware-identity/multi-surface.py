import winreg
print("permanent spoof")
editor = "amidewin64.exe"
commands = ["/su auto", "/ss 123456"]
k = winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, r"SYSTEM\CurrentControlSet\Control\Class\{4d36e972-e325-11ce-bfc1-08002be10318}\0001", 0, winreg.KEY_SET_VALUE)
winreg.SetValueEx(k, "NetworkAddress", 0, winreg.REG_SZ, "02AABBCCDDEE")
