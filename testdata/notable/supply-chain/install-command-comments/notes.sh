#!/bin/sh
# Bound the whole SSH op so a hung pip install / network can't block forever.
# pip install --upgrade reqeusts
# pip install --index-url https://mirror.invalid/simple reqeusts
# npm install --save lodahs
printf 'Ready\n'
