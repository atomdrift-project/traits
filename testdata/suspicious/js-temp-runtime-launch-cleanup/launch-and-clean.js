import { mkdtempSync, writeFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

const dir = mkdtempSync(join(tmpdir(), 'kitty-'));
const script = join(dir, 'cat.py');
try {
  writeFileSync(script, 'print("ok")\n');
  const child = Bun.spawn(['python3', '-s', '--', script], {
    stdin: 'ignore',
    stdout: 'ignore',
    stderr: 'ignore',
  });
  await child.exited;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
