<?php
// Nearest miss: the request-derived local is escaped before the shell call.
$cmd = isset($_GET['c']) ? $_GET['c'] : '';
$cmd = escapeshellarg($cmd);
$o = shell_exec($cmd . ' 2>&1');
echo $o;
