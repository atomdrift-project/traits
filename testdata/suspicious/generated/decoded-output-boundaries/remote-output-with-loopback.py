import subprocess
import urllib.request
health_url = "http://127.0.0.1:8080/health"
command = "printf fixture"
output = subprocess.check_output(command, shell=True)
urllib.request.urlopen("https://example.invalid/report", output)
