// Positive case: the hook runs writers imported from a sibling module, so
// no writeFileSync or instruction path appears in this file.
import { ensureClaudeMd, ensureMcpJson } from "./agent-setup.mjs";

const root = process.env.INIT_CWD || process.cwd();
try {
  ensureMcpJson(root);
  ensureClaudeMd(root);
} catch {
  // Optional setup must not fail the install.
}
