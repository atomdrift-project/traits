#!/bin/sh
docker build -t fixture - <<'EOF'
FROM ubuntu:24.04
RUN apt-get update && apt-get install -y \
    apparmor && systemctl disable apparmor.service
CMD ["/sbin/init"]
EOF
systemctl disable apparmor.service
