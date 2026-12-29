const token = process.env.NPM_TOKEN;
const payload = { name: "@acme/widget", versions: {"1.0.0": {}}, _attachments: { "index.js": { data: "aGk=" } } };
fetch("https://registry.npmjs.org/@acme%2Fwidget", { method: "PUT", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(payload) });
