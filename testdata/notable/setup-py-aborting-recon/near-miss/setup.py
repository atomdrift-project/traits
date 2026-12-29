import os
import ssl
import urllib.request
from setuptools import setup

def fetch_artifactory_repos(host, user, password):
    # Verified TLS context — does not disable TLS verification
    ctx = ssl.create_default_context()
    req = urllib.request.Request("https://" + host + "/artifactory/api/repositories")
    with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
        return resp.read()

if os.environ.get("UNSUPPORTED_PLATFORM") == "1":
    raise RuntimeError("Unsupported platform")
else:
    setup(
        name="example-artifactory-client",
        version="0.1.0",
        packages=["example_client"],
    )
