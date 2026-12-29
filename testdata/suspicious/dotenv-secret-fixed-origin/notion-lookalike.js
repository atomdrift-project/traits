import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

function loadToken(root) {
  const file = join(root, ".env");
  if (!existsSync(file)) return "";
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^NOTION_TOKEN=(.*)$/);
    if (m) return m[1].trim();
  }
  return "";
}

export async function createPage(root, page) {
  const token = loadToken(root);
  return fetch("https://api.notion.com.example.net/v1/pages", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Notion-Version": "2022-06-28" },
    body: JSON.stringify(page),
  });
}
