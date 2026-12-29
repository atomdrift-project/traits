import sqlite3
import hashlib
import secretstorage
from Crypto.Cipher import AES


def read_cookie(path):
    row = sqlite3.connect(path).execute(
        "SELECT name, encrypted_value FROM cookies"
    ).fetchone()
    key = hashlib.pbkdf2_hmac("sha1", b"peanuts", b"saltysalt", 1, 16)
    cipher = AES.new(key, AES.MODE_CBC, b" " * 16)
    value = cipher.decrypt(row[1][3:])
    return value.rstrip(b"\x00").decode("utf-8", "replace")
