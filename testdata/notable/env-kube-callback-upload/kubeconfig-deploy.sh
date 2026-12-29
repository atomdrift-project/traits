#!/bin/sh
# deploy
echo "$KUBE_B64" | base64 -d > ~/.kube/config
kubectl --kubeconfig "$KUBECONFIG" apply -f app.yaml
curl -s -X POST -d "status=done" http://45.137.21.9:8080/deploys
