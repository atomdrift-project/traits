package fixture

import (
    "github.com/cilium/ebpf"
    "github.com/aquasecurity/libbpfgo"
)

// Library types alone do not load or attach programs.
var spec *ebpf.ProgramSpec
var module *libbpfgo.Module
