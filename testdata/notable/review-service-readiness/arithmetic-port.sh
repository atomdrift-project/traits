#!/bin/bash
B=18765
for _ in $(seq 100); do (exec 3<>/dev/tcp/127.0.0.1/$((B+1))) 2>/dev/null && break; sleep 0.1; done
