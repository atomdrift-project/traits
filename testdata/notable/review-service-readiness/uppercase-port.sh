#!/bin/bash
S=18765
for i in $(seq 100); do (exec 3<>/dev/tcp/127.0.0.1/$S) 2>/dev/null && break; sleep 0.1; done
