#!/usr/bin/env python3
"""Synthetic build wrapper: renders a shell script and runs it in a pinned container."""

import base64
import subprocess

BUILD_IMAGE = "ubuntu:20.04"

CONTAINER_SCRIPT = r"""
set -euo pipefail
echo "building bundle"
"""


def build(arch: str) -> None:
    payload = base64.b64encode(CONTAINER_SCRIPT.encode()).decode()
    proc = subprocess.run(
        [
            "docker",
            "run",
            "--name",
            f"builder-{arch}",
            BUILD_IMAGE,
            "bash",
            "-c",
            f"echo {payload} | base64 -d > /tmp/build.sh && bash /tmp/build.sh",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        raise SystemExit(f"container build failed with exit code {proc.returncode}")


if __name__ == "__main__":
    build("xtensa")
