#!/bin/sh
timeout --kill-after=15s 600s go test -c -o miner.test ./miner
