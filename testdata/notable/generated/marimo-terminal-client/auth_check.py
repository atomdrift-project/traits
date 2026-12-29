"""Report whether a marimo server is affected by CVE-2026-39987."""
import sys
import websocket


def accepts_anonymous(host):
    url = "ws://" + host + "/terminal/ws"
    try:
        ws = websocket.create_connection(url, timeout=5)
    except websocket.WebSocketBadStatusException:
        return False
    ws.close()
    return True


print("affected" if accepts_anonymous(sys.argv[1]) else "not affected")
