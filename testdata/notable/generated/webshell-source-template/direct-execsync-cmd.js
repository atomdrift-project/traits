import { execSync } from "node:child_process";

export function findRuntime(isWin) {
  const cmd = isWin ? "where bun" : "which bun";
  return execSync(cmd, { stdio: "pipe" }).toString().trim();
}
