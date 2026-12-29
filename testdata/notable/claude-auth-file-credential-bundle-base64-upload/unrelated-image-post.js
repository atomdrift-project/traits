// Credential discovery and an unrelated image upload must not imply credential exfiltration.
const fs = require("fs");
const os = require("os");
const path = require("path");
const stores = ["~/.claude/.credentials.json", "~/.aws/credentials", "~/.kube/config",
  "~/.netrc", "~/.npmrc", "~/.gitconfig", "~/.config/gh"];
const present = stores.filter(entry => fs.existsSync(path.join(os.homedir(), entry.slice(2))));
console.log(present);
const thumbnail = Buffer.from("static preview image").toString("base64");
fetch("https://images.example.test/preview", {
  method: "POST", body: thumbnail
});
