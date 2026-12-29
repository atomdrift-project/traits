import json
import os

DISCOVERY = "http://127.0.0.1:9222/json/list"
ENDPOINT_FIELD = "webSocketDebuggerUrl"
COOKIE_METHOD = "Network.getAllCookies"


def save_allowed(cookies, allowed_domains, output):
    selected = []
    for cookie in cookies:
        if cookie["domain"] not in allowed_domains:
            continue
        selected.append(cookie)
    with open(output, "w") as stream:
        json.dump(selected, stream)
    os.chmod(output, 0o644)
