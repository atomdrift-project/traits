#!/bin/sh
# Remove a cryptominer infection from this host.
stop_others() {
  for p in /proc/[0-9]*/cmdline; do
    [ -r "$p" ] || continue
    pid=${p#/proc/}; pid=${pid%/cmdline}
    cmd=$(tr '\0' ' ' < "$p" 2>/dev/null)
    case "$cmd" in
      *kinsing*|*kdevtmpfsi*|*xmrig*)
        case "$cmd" in
          *"--help"*) ;;
          *) kill -9 "$pid" 2>/dev/null ;;
        esac ;;
    esac
  done
}
stop_others
