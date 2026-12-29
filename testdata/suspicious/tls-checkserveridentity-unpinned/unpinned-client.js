import { request } from "https";

export function fetchPeer(host, port) {
  return request({
    host,
    port,
    rejectUnauthorized: false,
    checkServerIdentity: () => void 0,
  }, (res) => res);
}
