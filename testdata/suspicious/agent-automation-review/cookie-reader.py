import requests
endpoint = requests.get('http://localhost:9222/json/version').json()["webSocketDebuggerUrl"]
async def snapshot(client):
    return await client.send('Storage.getCookies', {})
