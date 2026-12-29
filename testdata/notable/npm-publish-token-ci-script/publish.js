// CI publish step: reads the registry token from the job environment and
// uploads the packed tarball to the public npm registry.
import { readFileSync } from 'node:fs';

const token = process.env.NPM_TOKEN;
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const tarball = readFileSync(`${pkg.name.replace('@', '').replace('/', '-')}-${pkg.version}.tgz`);

const body = {
  name: pkg.name,
  'dist-tags': { latest: pkg.version },
  access: 'public',
  versions: { [pkg.version]: { name: pkg.name, version: pkg.version } },
  _attachments: {
    [`${pkg.name}-${pkg.version}.tgz`]: {
      content_type: 'application/octet-stream',
      data: tarball.toString('base64'),
      length: tarball.length,
    },
  },
};

const res = await fetch(`https://registry.npmjs.org/${pkg.name.replace('/', '%2F')}`, {
  method: 'PUT',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});
if (!res.ok) {
  console.error(`publish failed: ${res.status}`);
  process.exit(1);
}
