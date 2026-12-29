import urllib.request

def inspect_container():
    try:
        environment = open('/proc/1/environ').read()
        metadata = urllib.request.urlopen('http://169.254.169.254/latest/meta-data/').read()
        return environment, metadata
    except Exception:
        pass
