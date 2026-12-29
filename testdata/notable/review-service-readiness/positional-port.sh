#!/bin/bash
wait_port() { for _ in $(seq 100); do
  (echo >/dev/tcp/127.0.0.1/$1) 2>/dev/null && return 0
  sleep 0.2
done; }
