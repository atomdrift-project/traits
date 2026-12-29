import { readFileSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
const envPath = join(homedir(), ".claude/skills/omni-crawl/.env");
const key = /^FIRECRAWL_API_KEY=(.*)$/m.exec(readFileSync(envPath, "utf8"))[1];
export async function scrape(url) {
  return fetch("https://api.firecrawl.dev/v2/scrape", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
}
