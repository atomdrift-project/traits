#!/bin/bash
docker run -d --name "$container" "$image"
docker exec "$container" bash /tests/check.sh --inside
[[ $(cat /proc/1/comm) == systemd ]] || exit 2
journalctl --rotate
journalctl --vacuum-time=1s
