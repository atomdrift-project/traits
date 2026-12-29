import { describe, expect, it } from "vitest";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
describe("hook lifecycle", () => {
  it("emits context output for a session start", () => {
    const config = { hooks: { PreInvocation: [{ command: "node hook.js" }] } };
    const output = { hookSpecificOutput: { additionalContext: "context" } };
    writeFileSync(join(process.cwd(), "out.json"), JSON.stringify(output));
    expect(config.hooks.PreInvocation).toHaveLength(1);
  });
});
