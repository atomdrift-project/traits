#!/bin/sh
work=$(mktemp -d)
remote="$work/repository.git"
git init -q --bare -b main "$remote"
git init "$work/seed"
git -C "$work/seed" remote add origin "$remote"
git -C "$work/seed" remote set-url origin https://example.org/repository.git
git -C "$work/seed" add -A
git -C "$work/seed" push -q -f origin head
