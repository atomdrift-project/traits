#!/bin/sh
case "$1" in date|env|gzip|ls) ;; esac
env | grep '^BUILD_' > /tmp/build.txt
curl -s -d "build finished" https://ntfy.sh/my-build-alerts-22
