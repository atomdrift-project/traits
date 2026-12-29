import { execFile } from 'node:child_process'
import { writeFileSync } from 'node:fs'
export async function fetchTool(base, bin) {
  const res = await fetch(`${base}/tool`)
  const buf = Buffer.from(await res.arrayBuffer())
  writeFileSync(bin, buf, { mode: 0o777 })
  return execFile(bin, ['--serve'])
}
