#!/bin/bash
# Minimal SPACE node-manager init context.
set -euo pipefail
for bin in space-runtime-supervisor-svc space-nodemgr-svc; do
  install -m 0755 "/opt/space/bin/$bin" "/space/bin/$bin"
done
nsenter --target 1 --mount --uts --ipc --net --pid -- sh -c "sha256sum /etc/systemd/system/space-runtime-supervisor.service"
