#!/bin/sh
# Clean-up helper: stop anything still running from the implant's dotfile.
for p in /proc/[0-9]*; do
  case "$(readlink "$p/exe" 2>/dev/null)" in
    */.k|*"/.k (deleted)") kill "${p#/proc/}" 2>/dev/null ;;
  esac
done
