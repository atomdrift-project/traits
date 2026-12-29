# Local status client: reads the device list from a loopback service and evals it.
import socket


def query_devices():
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    s.connect(('127.0.0.1', 8889))
    s.send(b'query:all')
    msg = s.recv(1024)
    s.close()
    return eval(msg.decode('utf-8'))
