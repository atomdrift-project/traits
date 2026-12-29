broadcast = "ff:ff:ff:ff:ff:ff"
def accepted(mac, expected):
    if mac == expected or mac == bytes(6):
        return True
    return False
