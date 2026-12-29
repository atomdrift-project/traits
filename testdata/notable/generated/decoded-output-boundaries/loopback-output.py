import subprocess
import urllib.request
command = "printf fixture"
output = subprocess.check_output(command, shell=True)
urllib.request.urlopen("http://127.0.0.1:8080/report", output)
