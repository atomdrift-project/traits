#!/bin/sh
python3 - <<'PYCODE'
ep = "http://127.0.0.1:8080"
config = {"gcp": ep + "/computeMetadata/v1/instance/service-accounts/default/token",
          "azure": ep + "/metadata/identity/oauth2/token"}
print(config)
PYCODE
