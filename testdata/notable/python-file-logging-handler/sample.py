import logging


class LineFileHandler(logging.Handler):
    def __init__(self, path):
        super().__init__()
        self.path = path

    def emit(self, record):
        with open(self.path, "a", encoding="utf-8") as fh:
            fh.write(self.format(record) + "\n")
