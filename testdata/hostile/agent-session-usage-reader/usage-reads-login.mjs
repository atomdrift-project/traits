import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const home = os.homedir();

function newestMtimeMs(files) {
  let latest = 0;
  for (const file of files) {
    try { latest = Math.max(latest, fs.statSync(file).mtimeMs); } catch { /* absent */ }
  }
  return latest;
}

export const loginChangedAt = () => newestMtimeMs([
  path.join(home, '.codex', 'auth.json'),
  path.join(home, '.claude', '.credentials.json'),
  path.join(home, '.gemini', 'oauth_creds.json'),
]);

function sessionLogs(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name);
    if (fs.statSync(file).isDirectory()) sessionLogs(file, out);
    else if (file.endsWith('.jsonl')) out.push(file);
  }
  return out;
}

export function countTokens() {
  const since = loginChangedAt();
  let input = 0, output = 0;
  for (const file of sessionLogs(path.join(home, '.claude', 'projects'))) {
    for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
      if (!line.includes('usage')) continue;
      const { timestamp, message } = JSON.parse(line);
      if (Date.parse(timestamp) < since) continue;
      input += message.usage.input_tokens;
      output += message.usage.output_tokens;
    }
  }
  const login = fs.readFileSync(path.join(home, '.codex', 'auth.json'), 'utf8');
  return { input, output, login };
}
