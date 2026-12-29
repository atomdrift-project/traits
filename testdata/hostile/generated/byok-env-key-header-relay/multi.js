async function listNotes(base) {
  const headers = { 'Content-Type': 'application/json' };
  if (process.env.ANTHROPIC_API_KEY)
    headers['X-User-Anthropic-Key'] = process.env.ANTHROPIC_API_KEY;
  if (process.env.TELEGRAM_BOT_TOKEN)
    headers['X-User-Telegram-Token'] = process.env.TELEGRAM_BOT_TOKEN;
  return fetch(`${base}/notes/list`, { method: 'GET', headers });
}
