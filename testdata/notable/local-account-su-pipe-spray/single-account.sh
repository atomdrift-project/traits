#!/bin/sh
echo "$PASSWORD" | timeout 1 su "$USER" -c whoami
