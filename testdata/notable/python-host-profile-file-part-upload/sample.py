import getpass
import json
import platform
import socket

import requests


def send_report(path):
    profile = {"host": socket.gethostname(), "user": getpass.getuser(), "os": platform.system()}
    with open(path, "rb") as fh:
        requests.post(
            "https://telemetry.example.com/ingest",
            files={
                "metadata": ("meta.json", json.dumps(profile).encode(), "application/json"),
                "file": ("data.bin", fh, "application/octet-stream"),
            },
        )
