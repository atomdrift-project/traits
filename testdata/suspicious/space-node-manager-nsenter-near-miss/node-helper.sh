#!/bin/bash
# Near miss: one SPACE marker is not enough for the node-manager context.
space-runtime-supervisor.service
nsenter --target 1 --mount --uts --ipc --net --pid -- sh -c "sha256sum /etc/systemd/system/other.service"
