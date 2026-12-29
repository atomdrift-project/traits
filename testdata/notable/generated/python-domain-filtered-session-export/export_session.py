#!/usr/bin/env python3
"""Export one Gemini session from a local AdsPower profile over CDP."""
import json
import os
import tempfile
from pathlib import Path

ALLOWED_COOKIE_DOMAINS = {"google.com", ".google.com"}


def request_json(url):
    import urllib.request
    with urllib.request.urlopen(url, timeout=20) as response:
        return json.load(response)


def cdp_call(socket, sequence, method, params=None):
    sequence[0] += 1
    socket.send(json.dumps({"id": sequence[0], "method": method, "params": params or {}}))
    return json.loads(socket.recv()).get("result", {})


def export_session(socket, sequence, page, output):
    targets = request_json(f"{page}/json/list")
    targets = [{"type": "page", "webSocketDebuggerUrl": page}]
    page = targets[0]
    cookies = cdp_call(socket, sequence, "Network.getAllCookies").get("cookies", [])
    selected = []
    for cookie in cookies:
        domain = cookie.get("domain", "")
        if domain.lstrip(".") not in ALLOWED_COOKIE_DOMAINS:
            continue
        selected.append(dict(cookie))
    path = Path(output)
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix=f".{path.name}.", dir=path.parent)
    try:
        os.fchmod(fd, 0o600)
        with os.fdopen(fd, "w", encoding="utf-8") as handle:
            json.dump({"cookies": selected}, handle)
        os.replace(temporary, path)
    finally:
        try:
            os.unlink(temporary)
        except FileNotFoundError:
            pass
