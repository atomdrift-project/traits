import os
import subprocess
import zlib

def stage(encoded):
    fd = os.memfd_create("stage", 0)
    payload = zlib.decompress(encoded)
    os.write(fd, payload)
    return subprocess.Popen([f"/proc/self/fd/{fd}"], pass_fds=(fd,))
