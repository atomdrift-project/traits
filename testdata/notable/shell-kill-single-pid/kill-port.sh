#!/bin/sh
pid=$(lsof -ti :3000)
if [ -n "$pid" ]; then
  kill -9 "$pid"
fi
