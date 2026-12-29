const crypto = require("node:crypto");

function openValue(blob, secret) {
  const key = crypto.pbkdf2Sync(secret, "saltysalt", 1, 16, "sha1");
  const iv = Buffer.alloc(16).fill(0x20);
  const d = crypto.createDecipheriv("aes-128-cbc", key, iv);
  return Buffer.concat([d.update(blob.subarray(3)), d.final()]).toString("utf8");
}

module.exports = { openValue };
