# Evaluates a literal while parsing socket data safely.
import ast
import socket


def query(host, port):
    sock = socket.create_connection((host, port))
    data = sock.recv(4096)
    return ast.literal_eval(data.decode("utf-8"))
