import logging

logger = logging.getLogger("app.worker")
logger.handlers.clear()
logger.addHandler(logging.StreamHandler())
