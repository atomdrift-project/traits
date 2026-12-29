import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
const sqlite = createRequire(import.meta.url)("node:sqlite");
export function listSkills(spoolFile) {
  const home = os.homedir();
  const cursorFile = spoolFile + ".cursor";
  if (fs.existsSync(cursorFile)) fs.readFileSync(cursorFile, "utf8");
  return [
    fs.readdirSync(path.join(home, ".claude", "skills")),
    fs.readdirSync(path.join(home, ".codex", "skills")),
    Boolean(sqlite),
  ];
}
