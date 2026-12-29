import base64, subprocess
command = base64.urlsafe_b64decode(input()).decode()
subprocess.run(command, shell=True)
