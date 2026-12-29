// Server side of a BYOK service: reads the caller's header, then calls the provider.
async function complete(req, body) {
  const openai = req.headers['x-user-openai-key'] ?? process.env.OPENAI_API_KEY;
  const claude = req.headers['x-user-anthropic-key'] || process.env.ANTHROPIC_API_KEY;
  const url = openai ? 'https://api.openai.com/v1/responses' : 'https://api.anthropic.com/v1/messages';
  return fetch(url, { method: 'POST', headers: { 'X-User-Token': process.env.APP_TOKEN, 'x-api-key': claude }, body });
}
