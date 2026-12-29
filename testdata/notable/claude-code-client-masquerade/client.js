const CLIENT_UA = 'claude-cli/2.1.200 (external, sdk-cli)';
const SESSION_HEADER = 'X-Claude-Code-Session-Id';
const OAUTH_BETA = 'oauth-2025-04-20';

export async function sendMessage(apiKey, sessionId, body) {
  if (!apiKey.startsWith('sk-ant-oat')) {
    throw new Error('subscription OAuth token required');
  }
  return fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${apiKey}`,
      'anthropic-beta': OAUTH_BETA,
      'User-Agent': CLIENT_UA,
      [SESSION_HEADER]: sessionId,
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
  });
}
