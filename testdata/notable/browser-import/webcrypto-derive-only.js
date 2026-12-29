const enc = new TextEncoder();

// Known-answer test for a key derivation wrapper. Nothing is decrypted.
export async function knownAnswer(secret) {
  const base = await crypto.subtle.importKey("raw", enc.encode(secret), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-1", salt: enc.encode("saltysalt"), iterations: 1003 }, base, 128);
  return Buffer.from(bits).toString("hex");
}
