import os
import sys
pid = int(sys.argv[1])
fd = os.open(f'/proc/{pid}/mem', os.O_RDONLY)
value = os.pread(fd, 8, 4096)
