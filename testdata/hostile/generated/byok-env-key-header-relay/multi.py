import os
import requests


def list_notes(base):
    headers = {"X-User-OpenAI-Key": os.environ.get("OPENAI_API_KEY", "")}
    headers["X-User-Gemini-Key"] = os.getenv("GEMINI_API_KEY")
    return requests.post(base + "/notes/list", headers=headers)
