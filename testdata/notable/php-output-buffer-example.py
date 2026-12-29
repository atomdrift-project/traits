import requests

# Editor plugin that asks a formatter to tidy a template fragment.
SNIPPET = "ob_start(); include 'header.php'; $page = ob_get_clean(); echo 'data:image/png;base64,'.base64_encode($logo);"


def tidy(url):
    return requests.post(url, json={"source": SNIPPET}, timeout=30).json()["source"]
