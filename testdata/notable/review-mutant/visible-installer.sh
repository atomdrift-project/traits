#!/bin/sh
# Raw-IP lab mirror installer: one visible path, no candidate walk, no key.
case "$(uname -m)" in
aarch64|arm64) u='http://149.245.193.90:8080/tool-arm64' ;;
*) u='http://149.245.193.90:8080/tool-amd64' ;;
esac
f=/usr/local/bin/tool
for p in /proc/[0-9]*; do
  [ "$(readlink "$p/exe" 2>/dev/null)" = "$f" ] && kill "${p#/proc/}"
done
curl -fsSL "$u" -o "$f" || exit 1
chmod +x "$f"
( exec "$f" --version )
