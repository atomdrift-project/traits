import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
async function stage(url, target) {
  const response = await fetch(url);
  const body = await response.text();
  fs.writeFileSync(target, body);
  fs.writeFileSync(helper, 'locally generated helper');
  spawnSync(helper, [], { shell: true });
}
