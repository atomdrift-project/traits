#!/bin/sh
for pid in $(pgrep unwanted); do
  kill -9 "$pid"
done
