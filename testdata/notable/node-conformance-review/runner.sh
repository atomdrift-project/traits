#!/bin/sh
REGISTRY=registry.example.test
ARCH=amd64
TEST_ARGS="--report-dir=/var/result"
env="-e TEST_ARGS=\"$TEST_ARGS\""
docker run --privileged=true --net=host -v /:/rootfs $env $REGISTRY/node-test-$ARCH:latest
