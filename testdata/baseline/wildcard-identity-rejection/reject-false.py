def accepted(mac, blocked):
    if mac == blocked or mac == bytes(6):
        return False
    return True
