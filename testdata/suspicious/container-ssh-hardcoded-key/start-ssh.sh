#!/usr/bin/env bash
set -euo pipefail

PUBLIC_KEY='ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPb2DHGrMGvwbjvDN8MTtvfSMQw4qxD1SSpTuIlA9lIz builder'
if [[ -n "${PUBLIC_KEY:-}" ]]; then
  touch /root/.ssh/authorized_keys
  if ! grep -Fqx -- "$PUBLIC_KEY" /root/.ssh/authorized_keys; then
    printf '%s\n' "$PUBLIC_KEY" >>/root/.ssh/authorized_keys
  fi
  chmod 600 /root/.ssh/authorized_keys
fi

exec /usr/sbin/sshd -D -e
