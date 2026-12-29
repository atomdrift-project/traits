<?php
/* Plugin Name: Cleanup helper */
if (isset($_POST['remove'])) { deactivate_plugins(plugin_basename(__FILE__), true); unlink(__FILE__); }
