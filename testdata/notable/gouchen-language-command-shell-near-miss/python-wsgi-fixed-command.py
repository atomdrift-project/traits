import subprocess

def application(environ, start_response):
    if environ.get("QUERY_STRING", "") == "status":
        out = subprocess.run("uptime", shell=True, stdout=subprocess.PIPE).stdout
        start_response("200 OK", [("Content-Type", "text/plain")])
        return [out]
    start_response("404 Not Found", [("Content-Type", "text/plain")])
    return [b""]
