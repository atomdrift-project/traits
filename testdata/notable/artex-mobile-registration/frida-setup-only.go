package agent

import _ "embed"

//go:embed frida_scripts/dex_dump.js
var dexDump string

func registerMobileSetup() {
	_ = writeTool("droid_frida_setup", "Prepare Frida", nil, nil)
	_ = writeTool("droid_unpack", "Dump an app's DEX", nil, nil)
}
