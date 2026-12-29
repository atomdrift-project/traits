const policy = trustedTypes.createPolicy("default", {createScript: s => s});
function toTrustedScript(s) { return policy.createScript(s); }
const src = script.getAttribute("src");
