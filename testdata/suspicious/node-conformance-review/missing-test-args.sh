#!/bin/sh
REGISTRY=registry.example.test
ARCH=amd64
docker run --privileged=true --net=host -v /:/rootfs $REGISTRY/node-test-$ARCH:latest
