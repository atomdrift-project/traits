export const payloads = {
  php: "<?php echo shell_exec($cmd); ?>",
  node: "const out = execSync(cmd, { encoding: \"utf8\" });",
  python: "subprocess.run(cmd, shell=True)",
};
