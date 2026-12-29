const fs = require("fs");
const proc = require("child_process");
const request = require("request-promise");

async function install(version) {
  const body = await request({ url: "https://tools.example.org/setup/init.sh", method: "GET" });
  fs.writeFileSync("init.sh", body);
  proc.execSync(`sh init.sh -y ${version}`);
}
module.exports = install;
