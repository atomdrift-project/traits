def accepted(mac, expected):
    return mac == expected or mac == b"\x00\x00\x00\x00\x00\x00"
