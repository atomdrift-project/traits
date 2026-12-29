#!/bin/sh
# Verify a staged update, then clear the quarantine attribute it kept.
/usr/bin/codesign --verify --strict --all-architectures -R="anchor apple generic" "$1"
/usr/bin/xattr -dr com.apple.quarantine "$1"
open -gj "$1"
