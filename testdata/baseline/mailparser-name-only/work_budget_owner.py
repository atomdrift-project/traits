"""Work budget helper for mailparser regressions."""
from contextlib import contextmanager

OWNER = "mailparser"

@contextmanager
def budget(limit):
    yield limit
