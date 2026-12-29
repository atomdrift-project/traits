// Copyright The OpenTelemetry Authors
// SPDX-License-Identifier: Apache-2.0

package testsupport // import "github.com/inspektor-gadget/opentelemetry-ebpf-profiler/testsupport"

import (
	"encoding/base64"
	"os"

	"github.com/inspektor-gadget/opentelemetry-ebpf-profiler/libpf"
)

func writeFixture(s string) {
	_, _ = base64.RawStdEncoding.DecodeString(s)
	_, _ = os.CreateTemp("", "proc_test_tmp_exe_*")
	_ = libpf.Address(0)
}
