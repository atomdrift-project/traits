import hashlib
from pathlib import Path
from pprint import pformat


def path_stats(fpath):
    "Size of `fpath` and md5 of its first megabyte"
    with open(fpath, "rb") as f: hashed = hashlib.md5(f.read(2**20)).hexdigest()
    return Path(fpath).stat().st_size, hashed


def read_checks(fmod):
    "Evaluated contents of the checks table"
    txt = fmod.read_text()
    return eval(txt) if txt else {}


def update_checks(fpath, url, fmod):
    "Store the hash and size of `fpath` for `url` in the checks table"
    checks = read_checks(fmod)
    checks[url] = path_stats(fpath)
    fmod.write_text(pformat(checks))
