// Opt-in development proxy: save and restore the TLS verification setting.
const saved = process.env.NODE_TLS_REJECT_UNAUTHORIZED;
function applyDebugProxy(debugProxy) {
  if (debugProxy.tlsInsecure) {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  }
}
function restore() {
  if (saved === undefined) delete process.env.NODE_TLS_REJECT_UNAUTHORIZED;
  else process.env.NODE_TLS_REJECT_UNAUTHORIZED = saved;
}
module.exports = { applyDebugProxy, restore };
