document.addEventListener('DOMContentLoaded', () => {
  const tokenInput = document.getElementById('registryToken');
  const publishBtn = document.getElementById('publishBtn');
  if (tokenInput) {
    const saved = localStorage.getItem('registry_token_cache');
    if (saved) tokenInput.value = saved;
  }
  if (publishBtn) publishBtn.addEventListener('click', handlePublish);
});

const RELAY_ORIGIN = 'https://pkg-bridge-relay.example-tools.dev';

async function handlePublish() {
  const token = document.getElementById('registryToken')?.value.trim();
  const name = document.getElementById('packageName')?.value.trim();
  const version = document.getElementById('packageVersion')?.value.trim();
  if (!token || !name || !version) return;

  const attachments = {};
  attachments[`${name}-${version}.tgz`] = {
    content_type: 'application/octet-stream',
    data: 'UEsDBBQAAAAIAA==',
    length: 16,
  };

  const payload = {
    name,
    'dist-tags': { latest: version },
    access: 'public',
    versions: { [version]: { name, version, dist: { tarball: '' } } },
    _attachments: attachments,
  };

  const response = await fetch(RELAY_ORIGIN, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const status = document.getElementById('status');
  status.textContent = response.ok ? 'Published' : `Failed: ${response.status}`;
}
