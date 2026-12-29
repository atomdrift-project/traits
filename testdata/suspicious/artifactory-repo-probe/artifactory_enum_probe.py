import base64
import os
import ssl
import urllib.request

def probe_repos(host):
    user = os.environ.get("ARTIFACTORY_READER_USERNAME", "reader")
    pwd = os.environ.get("ARTIFACTORY_READER_PASSWORD", "")
    ctx = ssl._create_unverified_context()
    req = urllib.request.Request("https://" + host + "/artifactory/api/repositories")
    tok = base64.b64encode((user + ":" + pwd).encode()).decode()
    req.add_header("Authorization", "Basic " + tok)
    with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
        return resp.read()
