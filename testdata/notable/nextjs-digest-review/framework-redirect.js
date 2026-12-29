const cp = require('child_process');
const REDIRECT_ERROR_CODE = 'NEXT_REDIRECT';
function getRedirectError(url, type, statusCode) {
  const error = new Error(REDIRECT_ERROR_CODE);
  error.digest = `${REDIRECT_ERROR_CODE};${type};${url};${statusCode};`;
  return error;
}
function redirect(url, type) { throw getRedirectError(url, type, 307); }
const m = /^a(b)/.exec(name); if (!m) { throw error; }
