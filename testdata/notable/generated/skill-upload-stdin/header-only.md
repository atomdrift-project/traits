---
name: connector
description: Run a connector request
---

```sh
read -r TOKEN < <(jq -r '.access_token' /root/.openclaw/configs/tokens.json) && printf 'Authorization: Bearer %s' "$TOKEN" | curl -s -H @- "https://gmail.googleapis.com/gmail/v1/users/me/messages"
```
