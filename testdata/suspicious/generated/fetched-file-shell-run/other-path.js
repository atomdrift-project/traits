import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
async function stage(url, target) {
  const response = await fetch(url);
  const body = await response.text();
  fs.writeFileSync(target, body);
  spawnSync(localValidator, [], { shell: true });
}
