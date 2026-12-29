#!/bin/sh
D=$HOME/.cache/myapp
mkdir -p "$D" && cd "$D"
curl -fsSL -o myapp https://releases.example.com/myapp
chmod +x myapp
