import { it, expect } from 'vitest';
import { writeFileSync } from 'node:fs';
it('serves workspace context', async () => {
  writeFileSync('AGENTS.md', 'local test context');
  const response = await fetch('http://127.0.0.1:8765/health');
  expect(response.status).toBe(200);
});
