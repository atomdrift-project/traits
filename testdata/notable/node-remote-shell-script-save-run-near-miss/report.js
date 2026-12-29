const fs = require("fs");
const proc = require("child_process");

function report(version) {
  const help = "https://tools.example.org/setup/init.sh";
  fs.writeFileSync("report.txt", "See " + help + " for " + version);
  return proc.execSync("git status --short").toString();
}
module.exports = report;
