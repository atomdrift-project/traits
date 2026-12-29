import os
paths = [os.path.expanduser("~/.npmrc"), os.path.expanduser("~/.git-credentials"),
         os.path.expanduser("~/.docker/config.json")]
for path in paths:
    try:
        with open(path) as f:
            value = f.read()
    except Exception:
        pass
