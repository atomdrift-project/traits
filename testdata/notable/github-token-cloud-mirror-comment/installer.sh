#!/usr/bin/env bash
# Build notes: Python artifacts live at https://example.s3.amazonaws.com/python/
set -euo pipefail
install_artifact() {
  local url="$1"
  curl -fsSL -H "Authorization: token ${GITHUB_TOKEN}" "$url" -o artifact.bin
}
install_artifact "https://api.github.com/repos/example/project/releases/latest"
