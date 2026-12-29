#!/bin/sh
for name in kcore sysrq-trigger; do
    [ -e "/proc/$name" ] && mount --bind /dev/null "/proc/$name"
done
