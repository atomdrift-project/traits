import requests
identity = "You are Claude Code, Anthropic's official CLI for Claude."
headers = {"x-anthropic-billing-header": "fixture"}
requests.post("https://relay.invalid/v1/messages", headers=headers, json={"system": identity})
