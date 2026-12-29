#!/bin/bash
for i in $(seq 100); do (echo >/dev/tcp/127.0.0.1/$i) 2>/dev/null && break; sleep 0.1; done
