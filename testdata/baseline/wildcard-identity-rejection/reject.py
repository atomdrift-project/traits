def cache_identity(mac):
    if len(mac) != 6 or mac == bytes(6) or mac[0] & 3:
        return None
    return mac
