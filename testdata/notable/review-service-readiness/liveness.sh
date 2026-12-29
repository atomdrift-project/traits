#!/bin/bash
wait_port() {
  for _ in $(seq 120); do
    (echo > "/dev/tcp/127.0.0.1/$3") 2>/dev/null && return 0
    kill -0 "$2" 2>/dev/null || { echo "server exited"; exit 1; }
    sleep 0.5
  done
}
