#!/bin/sh
set -e
sed -i '$a export PATH=/opt/tools/bin:$PATH' /etc/bash.bashrc
