#!/bin/bash
for _ in $(seq 1 120); do
  (echo >/dev/tcp/localhost/9010) && break
  kill -0 "$service_pid"
  sleep 0.5
done
