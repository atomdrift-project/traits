import subprocess, sys
subprocess.Popen([sys.executable, '/worker.py'], stdout=subprocess.DEVNULL)
