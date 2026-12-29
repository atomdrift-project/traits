# Reads the managed identity token to call ARM itself; nothing is forwarded.
import requests


def subscription_display_name(subscription_id):
    meta = requests.get(
        "http://169.254.169.254/metadata/identity/oauth2/token",
        params={"api-version": "2018-02-01", "resource": "https://management.azure.com/"},
        headers={"Metadata": "true"},
        timeout=5,
    )
    token = meta.json()["access_token"]
    resp = requests.get(
        f"https://management.azure.com/subscriptions/{subscription_id}?api-version=2020-01-01",
        headers={"Authorization": f"Bearer {token}"},
        timeout=10,
    )
    return resp.json().get("displayName")
