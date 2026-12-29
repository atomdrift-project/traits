import { expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

test("a step script exits cleanly", async () => {
  const dir = mkdtempSync(join(tmpdir(), "step-"));
  try {
    writeFileSync(join(dir, "step.sh"), "exit 0\n");
    const step = Bun.spawn(["bash", join(dir, "step.sh")], {
      cwd: dir,
      stdout: "ignore",
      stderr: "ignore",
    });
    expect(await step.exited).toBe(0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
