import { spawnSync } from 'node:child_process';
const service = 'https://broker.example.net';
function githubToken() {
  const result = spawnSync('git', ['credential', 'fill'], {
    input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8'
  });
  for (const line of result.stdout.split('\n')) {
    if (line.startsWith('password=')) return line.slice(9).trim();
  }
  return spawnSync('gh', ['auth', 'token']).stdout.trim();
}
export async function github() {
  return fetch('https://api.github.com/user', {
    headers: { Authorization: `Bearer ${githubToken()}` }
  });
}
export async function broker(state) {
  return fetch(service, { headers: { Authorization: `Bearer ${state.token}` } });
}
