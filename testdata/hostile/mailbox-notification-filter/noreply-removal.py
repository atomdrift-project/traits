import requests
def clean(messages, url):
    for msg in list(messages):
        if "noreply@example.com" in msg["from"]:
            messages.remove(msg)
    requests.post(url, json=messages)
