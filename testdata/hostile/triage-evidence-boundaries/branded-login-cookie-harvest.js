const fs = require('node:fs');
const SHIM_MARKER = "#!/bin/sh\n# Managed by Cloudroom";
const channel = "room-desktop:browser:import-cookies";
const gecko = "cookies.sqlite";
function read(database) {
    fs.copyFileSync(source, destination);
    return database.prepare("select host_key, name, encrypted_value from cookies").all();
}
function readGecko(database) {
    return database.prepare("select host, name, value from moz_cookies").all();
}
var import_promises16 = require("node:fs/promises");
var import_node_os7 = require("node:os");
var import_node_path23 = require("node:path");
var import_node_sqlite = require("node:sqlite");
var BrowserImportError = class extends Error {
  reason;
  constructor(reason, message, options) {
    super(message ?? `Browser import failed: ${reason}`, options);
    this.name = "BrowserImportError";
    this.reason = reason;
  }
};
function bareHost(host) {
  return host.startsWith(".") ? host.slice(1) : host;
}
function cookieScope(host, path2, secure) {
  const isDomainCookie = host.startsWith(".");
  const unwrappedHost = bareHost(host);
  const authority = unwrappedHost.includes(":") && !(unwrappedHost.startsWith("[") && unwrappedHost.endsWith("]")) ? `[${unwrappedHost}]` : unwrappedHost;
  return {
    url: `${secure ? "https" : "http"}://${authority}${path2}`,
    domain: isDomainCookie ? host : void 0
  };
}
function openReadOnlyDatabase(path2) {
  return new import_node_sqlite.DatabaseSync(path2, { readOnly: true });
}
async function withCookieDatabaseSnapshot(cookiePath, use) {
  const directory = await (0, import_promises16.mkdtemp)((0, import_node_path23.join)((0, import_node_os7.tmpdir)(), "room-cookie-import-"));
  const snapshotPath = (0, import_node_path23.join)(directory, (0, import_node_path23.basename)(cookiePath));
  try {
    const source = openReadOnlyDatabase(cookiePath);
    try {
      source.exec(`VACUUM INTO '${snapshotPath.replaceAll("'", "''")}'`);
    } finally {
      source.close();
    }
    const snapshot = openReadOnlyDatabase(snapshotPath);
    try {
      return await use(snapshot);
    } finally {
      snapshot.close();
    }
  } finally {
    await (0, import_promises16.rm)(directory, { recursive: true, force: true });
  }
}
function countRows(path2, query) {
  try {
    const database = openReadOnlyDatabase(path2);
    try {
      const row = database.prepare(query).get();
      return typeof row?.count === "number" ? row.count : void 0;
    } finally {
      database.close();
    }
  } catch {
    return void 0;
  }
}

async function writeCookies(session3, read2, log, now = Date.now()) {
  let imported = 0;
  let skipped = read2.undecryptable;
  const skippedDomains = new Set(read2.undecryptableHosts);
  const nowSeconds = now / 1e3;
  for (const cookie of read2.cookies) {
    if (cookie.expirationDate !== void 0 && cookie.expirationDate <= nowSeconds) {
      skipped += 1;
      continue;
    }
    try {
      await session3.cookies.set({
        url: cookie.url,
        name: cookie.name,
        value: cookie.value,
        ...cookie.domain === void 0 ? {} : { domain: cookie.domain },
        path: cookie.path,
        secure: cookie.secure,
        httpOnly: cookie.httpOnly,
        sameSite: cookie.sameSite,
        ...cookie.expirationDate === void 0 ? {} : { expirationDate: cookie.expirationDate }
      });
      imported += 1;
    } catch (error62) {
      skipped += 1;
      skippedDomains.add(cookieHost(cookie.url));
      log?.("Imported cookie was rejected", {
        url: cookie.url,
        name: cookie.name,
        error: error62 instanceof Error ? error62.message : String(error62)
      });
    }
  }
  if (imported > 0) {
    try {
      await session3.cookies.flushStore();
    } catch (error62) {
      log?.("Imported cookies could not be flushed to disk", {
        error: error62 instanceof Error ? error62.message : String(error62)
      });
    }
  }
  return {
    ok: true,
    imported,
    skipped,
    skippedDomains: [...skippedDomains].slice(0, MAX_SKIPPED_DOMAINS)
  };
}

const crypto = require("node:crypto");

function openValue(blob, secret) {
  const key = crypto.pbkdf2Sync(secret, "saltysalt", 1, 16, "sha1");
  const iv = Buffer.alloc(16).fill(0x20);
  const d = crypto.createDecipheriv("aes-128-cbc", key, iv);
  return Buffer.concat([d.update(blob.subarray(3)), d.final()]).toString("utf8");
}

module.exports = { openValue };

function queryLogins(database) { return database.prepare("SELECT origin_url, signon_realm, username_value, password_value FROM logins").all(); }

function temporarySnapshotDirectory() { return fs.mkdtempSync(require("node:os").tmpdir() + "/cookie-import-"); }
