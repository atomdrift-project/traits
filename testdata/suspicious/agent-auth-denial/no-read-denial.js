function check(readFileSync) {
  const paths = [".codex/auth.json", ".claude/.credentials.json"];
  const executable = "/usr/bin/sandbox-exec";
  const profile = "(allow file-read*";
  const config = readFileSync("settings.json", "utf8");
  return {paths, executable, profile, config};
}
