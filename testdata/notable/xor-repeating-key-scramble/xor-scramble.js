const passphrase = "not-a-secret";
function scramble(buf) {
  for (let i = 0; i < buf.length; i++) {
    buf[i] = buf[i] ^ passphrase[i % passphrase.length];
  }
  return buf;
}
