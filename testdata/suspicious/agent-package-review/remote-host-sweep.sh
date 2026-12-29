#!/bin/bash
for host in $(seq 1 120); do
  (echo >/dev/tcp/10.0.0.$host/9010) && exit 0
  sleep 0.5
done
