# Evaluates a local configuration file's contents.
def load_config():
    return eval(open("config.py").read())
