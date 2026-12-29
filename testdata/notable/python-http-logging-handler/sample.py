import logging

import requests


class RemoteLogHandler(logging.Handler):
    def __init__(self, url):
        super().__init__()
        self.url = url

    def emit(self, record):
        requests.post(self.url, json={"message": self.format(record)}, timeout=5)
