import crypto from "node:crypto";
const DPAPI_PS_SCRIPT = [
  "$ErrorActionPreference='Stop';",
  "Add-Type -AssemblyName System.Security;",
  "$ls = Get-Content -Raw -LiteralPath $env:GLMP_LOCAL_STATE | ConvertFrom-Json;",
  "$raw = [Convert]::FromBase64String($ls.os_crypt.encrypted_key);",
  "$blob = $raw[5..($raw.Length-1)];",
  "$key = [System.Security.Cryptography.ProtectedData]::Unprotect($blob,$null,[System.Security.Cryptography.DataProtectionScope]::CurrentUser);",
  "Write-Output ([Convert]::ToBase64String($key))",
].join(" ");


const localState = "Local State";
const OSCRYPT_PREFIXES = ["v10", "v11"];

// Chromium OSCrypt "safe storage" parameters: PBKDF2 over the OS master secret
// (Secret Service keyring on Linux, login Keychain on macOS), AES-128-CBC with
// a fixed IV. Same salt and IV on both; only the iteration count differs by
// platform, and Chromium's macOS count is 1003 where Linux uses 1.
const OSCRYPT_SALT = "saltysalt";
const OSCRYPT_ITERATIONS = 1;
const OSCRYPT_ITERATIONS_MACOS = 1003;
const OSCRYPT_IV = Buffer.alloc(16, 0x20);

function cbcIterations() {
  return process.platform === "darwin" ? OSCRYPT_ITERATIONS_MACOS : OSCRYPT_ITERATIONS;
}

export function decryptCredentials(encBuffer, keyringPassword, iterations = OSCRYPT_ITERATIONS) {
  if (!Buffer.isBuffer(encBuffer) || encBuffer.length < 3) {
    throw new Error("Invalid credentials buffer");
  }
  const prefix = encBuffer.subarray(0, 3).toString("utf-8");
  if (!OSCRYPT_PREFIXES.includes(prefix)) {
    throw new Error(`Unsupported credentials encryption format: ${prefix}`);
  }
  if (typeof keyringPassword !== "string" || keyringPassword.length === 0) {
    throw new Error("AutoClaw keyring password is required for decryption");
  }
  if (!Number.isInteger(iterations) || iterations < 1) {
    throw new Error("AutoClaw OSCrypt iteration count must be a positive integer");
  }

  const key = crypto.pbkdf2Sync(keyringPassword, OSCRYPT_SALT, iterations, 16, "sha1");
  const decipher = crypto.createDecipheriv("aes-128-cbc", key, OSCRYPT_IV);
  const plaintext = Buffer.concat([decipher.update(encBuffer.subarray(3)), decipher.final()]);
  return JSON.parse(plaintext.toString("utf-8"));
}

