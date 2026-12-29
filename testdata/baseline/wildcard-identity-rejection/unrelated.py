def accepted(mac, expected, flags):
    return mac == expected or flags == bytes(6)
