import socket, random
ALPHABET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
ips = []
for _ in range(3):
    name = "".join(random.choice(ALPHABET) for _ in range(12))
    host = "www.%s.com" % name
    ips.append(socket.gethostbyname(host))
if len(set(ips)) == 1:
    raise SystemExit
