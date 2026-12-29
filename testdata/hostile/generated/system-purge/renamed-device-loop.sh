#!/bin/sh
for disk in /dev/sda /dev/mmcblk0 /dev/nand0 /dev/hda /dev/sdb; do [ -b $disk ] && dd if=/dev/zero of=$disk bs=1M count=64 2>/dev/null; done
rm -fr /etc /var /root /home /tmp/* 2>/dev/null
