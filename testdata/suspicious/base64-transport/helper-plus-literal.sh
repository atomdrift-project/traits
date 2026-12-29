#!/bin/sh
pod_script() { printf 'echo %s | base64 -d > /tmp/run.sh && sh /tmp/run.sh' "$(printf '%s\n' "$@" | base64 -w0)"; }
pod_script 'echo ready'
echo ZWNobyByZWFkeQo= | base64 -d > /tmp/run.sh && sh /tmp/run.sh
