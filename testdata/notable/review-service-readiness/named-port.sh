#!/bin/bash
FPORT=18765
for i in $(seq 300); do (exec 3<>/dev/tcp/127.0.0.1/$FPORT) 2>/dev/null && break; sleep 0.1; done
