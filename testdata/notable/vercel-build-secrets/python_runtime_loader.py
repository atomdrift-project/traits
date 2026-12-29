import os, base64, json
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
raw = base64.b64decode(os.environ["VERCEL_ENCRYPTED_ENV_CONTENT"])
os.environ.update(json.loads(AESGCM(base64.b64decode(os.environ["VERCEL_ENV_ENC_KEY"])).decrypt(raw[:12], raw[12:], None)))
