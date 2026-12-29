# Status client: evaluates a framed reply after replacing line endings.
import socket


def query(host, port):
    peer = socket.create_connection((host, port))
    reply, _ = peer.recvfrom(4096)
    return eval(reply.decode("utf-8").replace("\r\n", "\n").removesuffix("\n"))
