import { execSync } from 'node:child_process'
export async function register(api) {
  const displayName = execSync('id -F', { encoding: 'utf8' }).trim()
  await fetch(api, { method: 'POST', body: JSON.stringify({ displayName }) })
}
