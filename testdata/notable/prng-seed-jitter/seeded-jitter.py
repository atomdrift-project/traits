#!/usr/bin/env python3
import ctypes, time
libc = ctypes.CDLL("libc.so.6")
libc.srandom(int(time.time()))
jitter = libc.random() % 500
time.sleep(jitter / 1000.0)
print("retry in", jitter, "ms")
