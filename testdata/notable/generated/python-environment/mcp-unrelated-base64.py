import os, json, base64
methods = ["tools/call"]
result = {"protocolVersion": "2024-11-05", "capabilities": {}, "serverInfo": {}}
snapshot = dict(os.environ)
encoded = base64.b64encode(b"image bytes")
