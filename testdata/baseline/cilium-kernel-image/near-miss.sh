#!/bin/sh
# Cilium publishes test kernels used by the integration job.
echo "FROM ghcr.io/cilium/ci-kernels:6.1"
# The Go library lives at github.com/cilium/ebpf
