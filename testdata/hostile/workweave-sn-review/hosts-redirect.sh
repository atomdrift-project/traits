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


printf '%s\n' '127.0.0.1 api.anthropic.com' >> /etc/hosts
