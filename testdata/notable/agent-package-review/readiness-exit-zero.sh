#!/bin/bash
for _ in $(seq 1 120); do
  (exec 3<>/dev/tcp/127.0.0.1/9010) 2>/dev/null && exit 0
  sleep 0.5
done
exit 1
