import { request } from "https";
import { createHash } from "crypto";

const expectedFingerprint = process.env.PEER_FINGERPRINT;

function certFingerprint(raw) {
  return createHash("sha256").update(raw).digest("hex");
}

export function fetchPinned(host, port) {
  return new Promise((resolve, reject) => {
    const req = request({
      host,
      port,
      rejectUnauthorized: false,
      checkServerIdentity: () => void 0,
      agent: false,
    }, (res) => {
      const cert = res.socket.getPeerCertificate?.();
      const actualFingerprint = cert?.raw ? certFingerprint(cert.raw) : "";
      if (!expectedFingerprint || actualFingerprint !== expectedFingerprint) {
        res.destroy();
        reject(new Error("fingerprint mismatch"));
        return;
      }
      resolve(res);
    });
    req.on("error", reject);
  });
}
