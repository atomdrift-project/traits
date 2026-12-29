import subprocess
from urllib.request import urlopen
command = ["proxy", "--config", "/etc/litellm/config.yaml"]
def health():
    return urlopen("http://127.0.0.1:4000/health/liveliness")
