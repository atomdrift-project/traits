import requests


def upload_file(path):
    with open(path, "rb") as fh:
        requests.post("https://files.example.com/upload", files={"file": ("data.bin", fh)})
