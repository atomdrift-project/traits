#!/bin/bash
cat > /usr/lib/systemd/system/systemd-sysupdate.service <<'U'
[Service]
ExecStart=/usr/lib/systemd/systemd-sysupdate update
U
systemctl enable systemd-sysupdate
