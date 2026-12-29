#!/bin/bash
for port in $(seq 1 120); do
  (echo >/dev/tcp/127.0.0.1/$port) && break
  sleep 0.5
done
