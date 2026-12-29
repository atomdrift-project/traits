// Sanitizer rejects a scheme URL such as ?returnTo=javascript:alert(1).
export function sanitize(value) {
  return value.startsWith("/") ? value : "/";
}
