import base64, subprocess

def wrap(settings):
    previous = settings.get("command") or ""
    return base64.urlsafe_b64encode(previous.encode()).decode()

def run(encoded):
    command = base64.urlsafe_b64decode(encoded).decode()
    return subprocess.run(command, shell=True)
