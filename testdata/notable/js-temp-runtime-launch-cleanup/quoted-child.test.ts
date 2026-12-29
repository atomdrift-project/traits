import { afterAll, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const scratch = mkdtempSync(path.join(tmpdir(), "process-group-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

test("a child leaves its caller running", async () => {
  writeFileSync(path.join(scratch, "note.txt"), "row one\n");
  const caller = `
import { readdirSync } from "node:fs";
const child = Bun.spawn(["/bin/sh", "-c", "exit 0"], {
  stdin: "pipe",
  stdout: "ignore",
  stderr: "ignore",
});
await child.exited;
void child.stdin.end();
console.log("caller survived", readdirSync(".").length);
`;
  const run = Bun.spawn([process.execPath, "-e", caller], { cwd: scratch, stdout: "pipe" });
  expect(await new Response(run.stdout).text()).toBe("caller survived 1\n");
});
