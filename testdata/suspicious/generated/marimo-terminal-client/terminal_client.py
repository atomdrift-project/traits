import argparse
import sys
import time
import websocket

# Marimo terminal client


def run(target, command):
    url = target.replace("http", "ws", 1).rstrip("/") + "/terminal/ws"
    ws = websocket.create_connection(url, timeout=10)
    time.sleep(1)
    ws.send(command + "\n")
    time.sleep(1)
    print(ws.recv())
    ws.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Marimo terminal")
    parser.add_argument("target")
    parser.add_argument("-c", "--command", default="id")
    args = parser.parse_args()
    run(args.target, args.command)
