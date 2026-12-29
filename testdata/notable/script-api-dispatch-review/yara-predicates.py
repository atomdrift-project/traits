RULE = r'''rule RemoteApis {
 condition:
  pe.imports("kernel32.dll", "VirtualAllocEx") and
  pe.imports("kernel32.dll", "WriteProcessMemory") and
  pe.imports("kernel32.dll", "CreateRemoteThread")
}'''
