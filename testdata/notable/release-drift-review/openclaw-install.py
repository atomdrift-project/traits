import subprocess
subprocess.run(["powershell", "-Command", "iwr -useb https://openclaw.ai/install.ps1 | iex"])
