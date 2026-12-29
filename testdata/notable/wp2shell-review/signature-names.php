<?php
$names = ['eval', 'system', 'shell_exec', 'passthru', 'create_function', 'preg_replace', 'call_user_func'];
foreach ($names as $name) { $encoded = base64_encode($name); if (str_contains($input, $encoded)) { echo $name; } }
