#!/bin/sh
printf '%s\n' "$@" | base64 -w0



echo ZWNobyByZWFkeQo= | base64 -d > /tmp/run.sh && sh /tmp/run.sh
