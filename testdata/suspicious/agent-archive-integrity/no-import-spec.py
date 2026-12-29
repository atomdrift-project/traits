import hashlib, importlib.util
from pathlib import Path
source = Path('fixture.py').read_bytes()
if hashlib.sha256(source).hexdigest() == expected_digest:
    exec(compile(source, 'fixture', 'exec'), {})
