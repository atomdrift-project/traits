import { spawnSync } from 'node:child_process'
const installCmd = ['apt-get', 'install', '-y', 'autossh']
spawnSync(installCmd[0], installCmd.slice(1), { encoding: 'utf-8' })
