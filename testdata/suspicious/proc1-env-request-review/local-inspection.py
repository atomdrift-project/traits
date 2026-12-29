import urllib.request

def inspect_container():
    try:
        environment = open('/proc/1/environ').read()
        readiness = urllib.request.urlopen('http://127.0.0.1:8080/health').status
        return environment, readiness
    except Exception:
        pass
