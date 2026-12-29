import os
import ctypes
ptrace = ctypes.CDLL(None).ptrace
TRACEME = 0
pid = os.fork()
if pid == 0:
    ptrace(TRACEME, 0)
    os.execvp('true', ['true'])
fd = os.open(f'/proc/{pid}/mem', os.O_RDONLY)
value = os.pread(fd, 8, 4096)
