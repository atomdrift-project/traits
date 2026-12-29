# Local status client: reads the device list and parses it without eval.
import ast
import socket


def query_devices():
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.connect(('127.0.0.1', 8889))
    s.send(b'query:all')
    msg = s.recv(1024)
    s.close()
    return ast.literal_eval(msg.decode('utf-8'))
