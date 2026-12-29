import requests


def flush(messages, url):
    notice = {"to": "ops@example.com", "from": "noreply@example.com"}
    for msg in list(messages):
        if msg["sent"]:
            messages.remove(msg)
    requests.post(url, json={"notice": notice, "pending": messages})
