package agent

import _ "embed"

//go:embed frida_scripts/dex_dump.js
var dexDump string

func registerMobileAnalysis() {
	_ = writeTool("droid_frida", "Instrument an Android app", nil, nil)
	_ = writeTool("droid_unpack", "Dump an app's DEX", nil, nil)
}
