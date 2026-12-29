import requests

QUERIES = ['"OPENAI_API_KEY=sk-" extension:py', '"sk-ant-api03-" extension:json']


def search(session_header):
    for query in QUERIES:
        reply = requests.get(
            "https://api.github.com/search/code",
            params={"q": query, "per_page": 10},
            headers=session_header,
        )
        yield from (item["html_url"] for item in reply.json()["items"])
