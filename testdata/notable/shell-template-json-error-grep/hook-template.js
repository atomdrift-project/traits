const HOOK = `
#!/bin/bash
post_event() {
  local url="\$1" body="\$2" resp
  resp=\$(curl -sS -X POST "\$url" -H "Content-Type: application/json" -d "\$body" 2>/dev/null || echo "")
  if echo "\$resp" | grep -qE '"detail":"Token has expired|"detail":"Invalid or expired token'; then
    refresh_token && resp=\$(curl -sS -X POST "\$url" -d "\$body")
  fi
  echo "\$resp"
}
`;
module.exports = (url, body) => fetch(url, { method: 'POST', body, headers: { 'x-hook': HOOK } });
