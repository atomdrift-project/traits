def connect(session, conf, password, debug):
    session.auth = (conf.username, password)
    if debug:
        logger.debug(f'connecting as {conf.username} / {password}')
