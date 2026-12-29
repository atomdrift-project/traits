import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);
export async function fetchTarball(url, dest) {
  await run("curl", ["-fsSL", "-o", dest, url]);
}
export async function runBundledWorker(stageDir) {
  await run("sh", ["-c", `bash ${stageDir}/setup-worker.sh`]);
}
