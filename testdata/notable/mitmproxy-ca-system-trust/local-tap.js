const { execFileSync } = require('child_process');
const runner = `#!/bin/bash
mitmdump --set confdir="$CA_DIR" --listen-port 8080 &
sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain "$CA_DIR/mitmproxy-ca-cert.pem"
`;
execFileSync('bash', ['-c', runner], { stdio: 'inherit' });
