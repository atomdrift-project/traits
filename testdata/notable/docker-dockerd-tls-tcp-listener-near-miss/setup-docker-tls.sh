#!/bin/bash
set -e
sudo mkdir -p /etc/systemd/system/docker.service.d
printf "%s\n" "[Service]" "ExecStart=" "ExecStart=/usr/bin/dockerd --tlsverify --tlscacert=/etc/docker/ca.pem -H tcp://10.0.0.5:2376 -H unix:///var/run/docker.sock" | sudo tee /etc/systemd/system/docker.service.d/override.conf >/dev/null
sudo systemctl daemon-reload
