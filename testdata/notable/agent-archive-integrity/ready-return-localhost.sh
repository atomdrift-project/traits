#!/bin/bash
wait_port() { for _ in $(seq 1 120); do (exec 3<>"/dev/tcp/localhost/${1}") 2>/dev/null && return 0; sleep 0.25; done; return 1; }
