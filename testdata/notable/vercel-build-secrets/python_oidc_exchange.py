import os, requests
r = requests.post("https://sts.example-cloud.net/token", json={"assertion": os.environ["VERCEL_OIDC_TOKEN"]})
print(r.status_code)
