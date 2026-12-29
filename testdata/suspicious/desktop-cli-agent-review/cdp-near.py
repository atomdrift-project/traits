import shutil
profile = "Google/Chrome/User Data"
args = ["--remote-debugging-port=9222", "--user-data-dir=copy"]
method = "Runtime.evaluate"
def configure(source, target):
    shutil.copytree(source, target)
