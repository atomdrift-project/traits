const enc = new TextEncoder();

async function deriveKey(secret) {
  const base = await crypto.subtle.importKey("raw", enc.encode(secret), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-1", salt: enc.encode("saltysalt"), iterations: 1003 },
    base, { name: "AES-CBC", length: 128 }, false, ["decrypt"]);
}

export async function openValue(blob, secret) {
  const key = await deriveKey(secret);
  const iv = new Uint8Array(16).fill(0x20);
  return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-CBC", iv }, key, blob.slice(3)));
}
