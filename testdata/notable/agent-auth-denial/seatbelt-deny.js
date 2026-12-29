function check(readFileSync) {
  const paths = [".codex/auth.json", ".claude/.credentials.json"];
  const executable = "/usr/bin/sandbox-exec";
  const profile = "(deny file-read-data file-write*";
  const config = readFileSync("settings.json", "utf8");
  return {paths, executable, profile, config};
}
