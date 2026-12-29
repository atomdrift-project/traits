import hashlib

KNOWN = {"4d967a30111bf29f0eba01c448b375c1629b2fed01cdfcc3aed91f1b57d5dd5e"}


def load(path):
    with open(path, "rb") as fh:
        text = fh.read()
    digest = hashlib.sha256(text).hexdigest()
    if digest and digest not in KNOWN:
        return None
    return exec(text)
