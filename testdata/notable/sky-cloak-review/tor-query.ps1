$hostPart = 'example'; $endpoint = $hostPart + '.onion/search';
cmd /c curl --socks5-hostname localhost:9050 -G --data-urlencode $query $endpoint
