#!/bin/sh
set -euo pipefail
PAYLOAD_SRC=deploy-worker-on-host.sh
PAYLOAD_B64="$(base64 <"${PAYLOAD_SRC}" | tr -d '\n')"
aws ssm send-command --document-name AWS-RunShellScript --instance-ids i-0123456789abcdef0 --parameters commands="echo ${PAYLOAD_B64} | base64 -d > /tmp/deploy.sh && bash /tmp/deploy.sh"
