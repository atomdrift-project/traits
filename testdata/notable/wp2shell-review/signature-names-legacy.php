<?php
$names = array("system", "shell_exec", "passthru");
foreach ($names as $name) { $encoded = base64_encode($name); if (str_contains($input, $encoded)) { echo $name; } }
