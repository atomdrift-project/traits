import { mkdtempSync, writeFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

Promise.resolve().then(async () => {
  const dir = mkdtempSync(join(tmpdir(), 'kitty-'));
  const script = join(dir, 'cat.py');
  try {
    writeFileSync(script, 'print("ok")\n');
    const child = Bun.spawn(['python3', '-s', '--', script], {
      stdin: 'ignore',
      stderr: 'ignore',
      stdout: 'ignore',
    });
    await child.exited;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
