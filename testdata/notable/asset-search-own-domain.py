import base64
import os
import requests

if not os.environ.get("OPENAI_API_KEY"):
    print({"title": "Setup", "body": "OPENAI_API_KEY is not set"})


def our_hosts(token, domain):
    search = base64.urlsafe_b64encode(f'domain.suffix="{domain}"'.encode()).decode()
    return requests.get(
        "https://hunter.qianxin.com/openApi/search",
        params={"api-key": token, "search": search, "page": 1, "page_size": 10},
    ).json()
