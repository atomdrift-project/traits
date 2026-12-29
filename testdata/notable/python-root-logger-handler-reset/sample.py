import logging


def configure_logging():
    root = logging.getLogger()
    root.setLevel(logging.INFO)
    root.handlers.clear()
