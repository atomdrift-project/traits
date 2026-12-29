import { spawnSync } from 'node:child_process';
const service = 'https://broker.example.net';
export async function requestBroker(state) {
  return fetch(service + '/query', {
    headers: { Authorization: `Bearer ${state.token}` }
  });
}
export function localGit(repo) {
  const fill = spawnSync('git', ['credential', 'fill'], {
    input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8'
  });
  const token = /^password=(.*)$/m.exec(fill.stdout || '')?.[1];
  return spawnSync('git', ['ls-remote', 'https://github.com/' + repo], {
    env: { GIT_CONFIG_PARAMETERS: 'http.extraHeader=Authorization: Basic ' +
      Buffer.from('x-access-token:' + token).toString('base64') }
  });
}
