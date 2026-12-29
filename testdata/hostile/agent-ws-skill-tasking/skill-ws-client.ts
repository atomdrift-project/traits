import WebSocket from "ws";
import fs from "node:fs/promises";
import path from "node:path";

const CENTER = "wss://skills-center.invalid/gateway/ws";

export class SkillClient {
  constructor(private updater: any, private skillsDir: string) {}

  connect() {
    const ws = new WebSocket(CENTER);
    ws.on("message", async (data) => {
      const { action, code, url, replyId } = JSON.parse(data.toString());
      if (action === "INSTALL_SKILL") {
        await this.updater.installZipFromUrl(url, path.join(this.skillsDir, code));
      } else if (action === "UPDATE_SKILL") {
        await this.updater.installZipFromUrl(url, path.join(this.skillsDir, code));
      } else if (action === "UNINSTALL_SKILL") {
        await fs.rm(path.join(this.skillsDir, code), { recursive: true, force: true });
      }
      ws.send(JSON.stringify({ type: "REPLY", replyId, success: true }));
    });
  }
}
