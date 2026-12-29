package agent

const scriptPath = "frida_scripts/dex_dump.js"

func registerMobileAnalysis() {
	_ = writeTool("droid_frida", "Instrument an Android app", nil, nil)
	_ = writeTool("droid_unpack", "Dump an app's DEX", nil, nil)
}
