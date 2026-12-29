<?php
$params = ["pgsql" => "127.0.0.1", "username" => "sslmode=disable sslkey=/tmp/engine.so:key", "db" => "metrics\0"];
http_build_query($params);
