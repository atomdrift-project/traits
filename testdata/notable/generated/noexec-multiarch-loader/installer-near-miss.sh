#!/bin/sh
# Installs the exampletool command for the current user.
set -e
for d in /tmp /var/tmp; do [ -w "$d" ] && cd "$d" && break; done
if grep -qs " $d .*noexec" /proc/mounts; then echo "$d is mounted noexec; set TMPDIR" >&2; exit 1; fi
case "$(uname -m)" in x86_64|amd64) a=amd64;; aarch64|arm64) a=arm64;; armv*) a=arm;; esac
f="exampletool_${a}"
u="https://downloads.example.org/$f"
curl -fsSL -o "$f" "$u" || wget -q -O "$f" "$u" || perl -MHTTP::Tiny -e 'HTTP::Tiny->new->mirror($ARGV[0],$ARGV[1])' "$u" "$f"
chmod +x "$f"
./"$f" --version
mkdir -p "$HOME/.local/bin" && mv "$f" "$HOME/.local/bin/exampletool"
