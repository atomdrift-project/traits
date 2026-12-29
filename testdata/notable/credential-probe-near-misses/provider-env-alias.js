async function timedFetch(url, init) {
  const res = await fetch(url, init);
  return { ok: res.ok, status: res.status };
}
async function testConnection(provider) {
  const env = process.env;
  if (provider === "anthropic") {
    return timedFetch("https://api.anthropic.com/v1/models", {
      headers: { "x-api-key": env.ANTHROPIC_API_KEY },
    });
  }
  return timedFetch("https://api.openai.com/v1/models", {
    headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}` },
  });
}
