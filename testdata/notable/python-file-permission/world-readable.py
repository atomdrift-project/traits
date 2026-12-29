import os


def create_lock(path):
    return os.open(path, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o644)


def restrict_file(path, fd):
    os.chmod(path, 0o644)
    os.fchmod(fd, 0o644)


permission_command = "chmod 0644 local.lock"
