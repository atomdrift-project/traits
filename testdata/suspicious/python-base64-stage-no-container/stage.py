#!/usr/bin/env python3
"""Synthetic staging helper: writes an embedded base64 blob to a host file and runs it."""

import subprocess

# Literal base64 of a one-line shell script, carried as an opaque blob.
STAGE_BLOB = "ZWNobyBzdGFnZWQgb24gaG9zdAo="


def stage() -> None:
    subprocess.run(
        [
            "bash",
            "-c",
            f"echo {STAGE_BLOB} | base64 -d > /tmp/stage.sh && bash /tmp/stage.sh",
        ],
        check=False,
    )


if __name__ == "__main__":
    stage()
