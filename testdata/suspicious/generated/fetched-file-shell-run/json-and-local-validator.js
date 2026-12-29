import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
async function catalogue(url, target) {
  const response = await fetch(url);
  const body = await response.text();
  JSON.parse(body);
  fs.writeFileSync(target, body);
}
function validate(command) {
  spawnSync(command, [], { shell: true });
}
