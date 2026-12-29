// LAN inventory: walks the /24 and records which hosts answer.
const base = process.argv[2];
const hosts = Array.from({ length: 254 }, (_, i) => base + "." + (i + 1));
for (const h of hosts) {
  const r = await fetch("http://" + h + ":3000/").catch(() => null);
  if (r) console.log(h, r.status);
}
