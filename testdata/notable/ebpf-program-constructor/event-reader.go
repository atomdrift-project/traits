package fixture

import (
    "github.com/cilium/ebpf"
    "github.com/cilium/ebpf/perf"
)

func events(m *ebpf.Map) (*perf.Reader, error) {
    return perf.NewReader(m, 4096)
}
