const process = require('node:process');
export function diagnostics() {
  return JSON.stringify({e: process.env, handles: process._getActiveHandles()});
}
export function normalReply(code) {
  this.statusCode = arguments[0] = 200;
}
