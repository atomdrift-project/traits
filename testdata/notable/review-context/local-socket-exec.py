import socket
sock = socket.socket(socket.AF_UNIX, socket.SOCK_DGRAM)
code = sock.recv(4096)
exec(code, globals())
