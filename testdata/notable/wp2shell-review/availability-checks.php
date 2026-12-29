<?php
function available() { return function_exists('system') && function_exists('shell_exec') && function_exists('passthru'); }
