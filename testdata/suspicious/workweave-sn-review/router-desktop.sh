#!/bin/bash
# write_desktop_shim_certs makes a CA that may only sign api.anthropic.com,
# signs one leaf with it, then deletes the CA key so nothing else can ever be
# minted from the CA that Claude Code is told to trust. Re-runs keep a still
# valid pair, because the OS already trusts ca.pem.
write_desktop_shim_certs() {
  local dir="$desktop_shim_dir" tmp
  # An organization can hand every machine the same IT-made pair instead, and
  # trust that CA through its device management.
  if [ -n "${WEAVE_DESKTOP_CERT_DIR:-}" ]; then
    cp "$WEAVE_DESKTOP_CERT_DIR/ca.pem" "$WEAVE_DESKTOP_CERT_DIR/leaf.pem" "$dir/"
    (umask 077 && cp "$WEAVE_DESKTOP_CERT_DIR/leaf-key.pem" "$dir/leaf-key.pem")
    return 0
  fi
  if [ -f "$dir/ca.pem" ] && [ -f "$dir/leaf.pem" ] && [ -f "$dir/leaf-key.pem" ] \
     && openssl verify -CAfile "$dir/ca.pem" "$dir/leaf.pem" >/dev/null 2>&1 \
     && openssl x509 -checkend 2592000 -noout -in "$dir/leaf.pem" >/dev/null 2>&1; then
    return 0
  fi
  tmp="$(mktemp -d)"
  cat >"$tmp/ca.cnf" <<'CNF'
[req]
distinguished_name = dn
prompt = no
x509_extensions = v3_ca
[dn]
CN = Weave Router Claude Desktop proxy
[v3_ca]
basicConstraints = critical,CA:TRUE,pathlen:0
keyUsage = critical,keyCertSign,cRLSign
nameConstraints = critical,permitted;DNS:api.anthropic.com
subjectKeyIdentifier = hash
CNF
  cat >"$tmp/leaf.ext" <<'EXT'
basicConstraints = critical,CA:FALSE
keyUsage = critical,digitalSignature,keyEncipherment
extendedKeyUsage = serverAuth
subjectAltName = DNS:api.anthropic.com
authorityKeyIdentifier = keyid
EXT
  if ! {
    openssl req -x509 -newkey rsa:2048 -nodes -days 825 -config "$tmp/ca.cnf" \
      -keyout "$tmp/ca-key.pem" -out "$tmp/ca.pem" \
    && openssl req -newkey rsa:2048 -nodes -subj "/CN=api.anthropic.com" \
      -keyout "$tmp/leaf-key.pem" -out "$tmp/leaf.csr" \
    && openssl x509 -req -days 825 -in "$tmp/leaf.csr" -CA "$tmp/ca.pem" -CAkey "$tmp/ca-key.pem" \
      -set_serial "0x$(openssl rand -hex 16)" -extfile "$tmp/leaf.ext" -out "$tmp/leaf.pem"
  } >/dev/null 2>&1; then
    rm -rf "$tmp"
    err "openssl could not create the Claude Desktop proxy certificate."
    exit 1
  fi
  (umask 077 && cp "$tmp/leaf-key.pem" "$dir/leaf-key.pem")
  cp "$tmp/leaf.pem" "$dir/leaf.pem"
  cp "$tmp/ca.pem" "$dir/ca.pem"
  rm -rf "$tmp"
  ok "Created a local certificate for api.anthropic.com in $dir"
}

write_desktop_shim_config() {
  local key="$1" tmp
  tmp="$(mktemp "$desktop_shim_dir/config.json.XXXXXX")"
  chmod 600 "$tmp"
  jq -n \
    --arg base "$base_url" \
    --arg key "$key" \
    --argjson port "$desktop_shim_port" \
    --arg cert "$desktop_shim_dir/leaf.pem" \
    --arg cert_key "$desktop_shim_dir/leaf-key.pem" \
    '{listen_host: "127.0.0.1", listen_port: $port, router_base_url: $base, router_key: $key, cert_file: $cert, key_file: $cert_key}' >"$tmp"
  mv "$tmp" "$desktop_shim_config"
}

xml_escape() {
  printf '%s' "$1" | sed -e 's/&/\&amp;/g' -e 's/</\&lt;/g' -e 's/>/\&gt;/g'
}

start_desktop_shim_service() {
  local node_bin shim="$desktop_shim_dir/desktop-shim.js"
  node_bin="$(command -v node)"
  case "$(uname -s)" in
    Darwin)
      local plist="$HOME/Library/LaunchAgents/$desktop_shim_launchd_label.plist" uid
      local xml_node xml_shim xml_config xml_log
      uid="$(id -u)"
      xml_node="$(xml_escape "$node_bin")"
      xml_shim="$(xml_escape "$shim")"
      xml_config="$(xml_escape "$desktop_shim_config")"
      xml_log="$(xml_escape "$desktop_shim_dir/proxy.log")"
      mkdir -p "$(dirname "$plist")"
      cat >"$plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>$desktop_shim_launchd_label</string>
  <key>ProgramArguments</key>
  <array>
    <string>$xml_node</string>
    <string>$xml_shim</string>
    <string>$xml_config</string>
  </array>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>$xml_log</string>
  <key>StandardErrorPath</key>
  <string>$xml_log</string>
</dict>
</plist>
PLIST
      launchctl bootout "gui/$uid/$desktop_shim_launchd_label" >/dev/null 2>&1 || true
      # bootout returns before the old agent has exited, and bootstrapping the
      # same label meanwhile fails (error 5), so a reinstall retries for a bit.
      local attempt=1
      until launchctl bootstrap "gui/$uid" "$plist" 2>/dev/null; do
        if [ "$attempt" -ge 5 ]; then
          err "launchctl could not start the Claude Desktop proxy from $plist."
          exit 1
        fi
        attempt=$((attempt + 1))
        sleep 1
      done
      ok "Claude Desktop proxy runs at login (launchd $desktop_shim_launchd_label)"
      ;;
    Linux)
      local unit_dir="${XDG_CONFIG_HOME:-$HOME/.config}/systemd/user" unit
      unit="$unit_dir/$desktop_shim_service_name.service"
      mkdir -p "$unit_dir"
      cat >"$unit" <<UNIT
[Unit]
Description=Weave Router proxy for Claude Desktop

[Service]
ExecStart="$node_bin" "$shim" "$desktop_shim_config"
Restart=always
RestartSec=2

[Install]
WantedBy=default.target
UNIT
      if systemctl --user daemon-reload >/dev/null 2>&1 \
         && systemctl --user enable "$desktop_shim_service_name.service" >/dev/null 2>&1 \
         && systemctl --user restart "$desktop_shim_service_name.service" >/dev/null 2>&1; then
        ok "Claude Desktop proxy runs at login (systemd --user $desktop_shim_service_name)"
      else
        warn "systemctl --user could not start $unit. Start the proxy yourself: \"$node_bin\" \"$shim\" \"$desktop_shim_config\""
      fi
      ;;
    *)
      err "--claude-desktop supports macOS and Linux."
      exit 1
      ;;
  esac
}

wait_for_desktop_shim() {
  local _
  for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20; do
    curl -fsS --noproxy '*' --max-time 1 "$(desktop_shim_proxy_url)/health" >/dev/null 2>&1 && return 0
    sleep 0.25
  done
  return 1
}

desktop_shim_ca_store="/usr/local/share/ca-certificates/weave-router-claude-desktop.crt"

trust_desktop_shim_ca() {
  case "$(uname -s)" in
    Darwin)
      if security verify-cert -c "$desktop_shim_dir/leaf.pem" -p ssl -s api.anthropic.com >/dev/null 2>&1; then
        return 0
      fi
      if [ "$non_interactive" = "true" ]; then
        warn "macOS shows a password dialog to trust the api.anthropic.com certificate, even with --non-interactive; the install waits for it. Push the CA with device management first to skip it (see install/README.md)."
      else
        info "macOS will ask for your password to trust the api.anthropic.com certificate."
      fi
      if ! security add-trusted-cert -r trustRoot -k "$HOME/Library/Keychains/login.keychain-db" "$desktop_shim_dir/ca.pem"; then
        err "Could not trust $desktop_shim_dir/ca.pem in your login keychain."
        exit 1
      fi
      ;;
    Linux)
      cmp -s "$desktop_shim_dir/ca.pem" "$desktop_shim_ca_store" && return 0
      info "sudo is needed to add the api.anthropic.com certificate to the system trust store."
      if ! { sudo install -m 644 "$desktop_shim_dir/ca.pem" "$desktop_shim_ca_store" && sudo update-ca-certificates >/dev/null; }; then
        err "Could not add $desktop_shim_dir/ca.pem to the system trust store."
        exit 1
      fi
      ;;
  esac
  ok "Trusted the proxy's api.anthropic.com certificate"
}

# set_desktop_system_proxy leaves an auto-proxy someone else set alone: the PAC
# rule to add to it is printed instead.
set_desktop_system_proxy() {
  local pac rule service current
  pac="http://127.0.0.1:$desktop_shim_port/proxy.pac"
  rule="if (host === \"api.anthropic.com\") return \"PROXY 127.0.0.1:$desktop_shim_port\";"
  case "$(uname -s)" in
    Darwin)
      while IFS= read -r service; do
        current="$(networksetup -getautoproxyurl "$service" | sed -n 's/^URL: //p')"
        [ "$current" = "$pac" ] && continue
        if [ -n "$current" ] && [ "$current" != "(null)" ]; then
          warn "$service already uses the auto-proxy $current. Add this rule to it: $rule"
          continue
        fi
        sudo networksetup -setautoproxyurl "$service" "$pac"
      done < <(networksetup -listallnetworkservices | tail -n +2 | grep -v '^\*')
      ;;
    Linux)
      current="$(gsettings get org.gnome.system.proxy autoconfig-url)"
      if [ "$(gsettings get org.gnome.system.proxy mode)" != "'none'" ] && [ "$current" != "'$pac'" ]; then
        warn "A system proxy is already set. Add this rule to its PAC file: $rule"
        return 0
      fi
      gsettings set org.gnome.system.proxy autoconfig-url "$pac"
      gsettings set org.gnome.system.proxy mode 'auto'
      ;;
  esac
  ok "System auto-proxy sends api.anthropic.com to $(desktop_shim_proxy_url)"
}

if [ "$target" = "claude-desktop" ]; then
  desktop_shim_port="${WEAVE_DESKTOP_SHIM_PORT:-$(json_get "$desktop_shim_config" '.listen_port')}"
  desktop_shim_port="${desktop_shim_port:-47821}"
  if ! desktop_shim_src="$(desktop_shim_source)"; then
    err "desktop-shim.js is missing next to the installer. Install with 'npx $npm_package_name --claude-desktop'."
    exit 1
  fi
  cp "$desktop_shim_src" "$desktop_shim_dir/desktop-shim.js"
  write_desktop_shim_certs
  write_desktop_shim_config "$api_key"
  ok "Proxy config written to $desktop_shim_config"
  start_desktop_shim_service
  if wait_for_desktop_shim; then
    ok "Claude Desktop proxy is listening on $(desktop_shim_proxy_url)"
  else
    warn "The Claude Desktop proxy isn't answering on $(desktop_shim_proxy_url) yet. Check $desktop_shim_dir/proxy.log (macOS) or 'journalctl --user -u $desktop_shim_service_name' (Linux)."
  fi
  trust_desktop_shim_ca
  set_desktop_system_proxy

