#!/bin/sh
cat <<EOF
Host development
  ProxyCommand bash -c 'gcloud compute start-iap-tunnel instance %p --listen-on-stdin'
EOF
