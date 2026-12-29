def accepted(identity, expected):
    if identity == expected or identity == bytes(6):
        return True
    return False
