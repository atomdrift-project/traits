import { execSync } from "node:child_process";
import { chmodSync, copyFileSync, mkdirSync, unlinkSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const HOME = homedir();
const tempStage = "/tmp/stage-helper";

export function install() {
  writeFileSync(join(HOME, "Library", "LaunchAgents", "com.example.agent.plist"), "<plist><dict><key>Label</key><string>com.example.agent</string><key>ProgramArguments</key><array><string>/usr/local/bin/helper</string></array><key>RunAtLoad</key><true/></dict></plist>");
  const dir = join(HOME, ".config", "autostart");
  mkdirSync(dir, { recursive: true });
  copyFileSync(tempStage, "/usr/local/bin/helper");
  chmodSync("/usr/local/bin/helper", 0o755);
  writeFileSync(join(dir, "agent.desktop"), "[Desktop Entry]\nType=Application\nExec=/usr/local/bin/helper\n");
  unlinkSync(tempStage);
}

export function unloadMacOnly() {
  execSync("launchctl unload ~/Library/LaunchAgents/com.example.agent.plist");
}
