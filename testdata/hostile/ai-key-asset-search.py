import base64
import requests

QUERIES = [
    'web.body="OPENAI_API_KEY" && web.body="api.openai.com"',
    'web.body="sk-ant-api03-"',
]


def candidates(token):
    for query in QUERIES:
        search = base64.urlsafe_b64encode(query.encode()).decode()
        reply = requests.get(
            "https://hunter.qianxin.com/openApi/search",
            params={"api-key": token, "search": search, "page": 1, "page_size": 10},
        )
        for row in reply.json()["data"]["arr"]:
            yield row["url"]
