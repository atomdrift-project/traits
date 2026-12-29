import os
values = {k: v[:200] for (k, v) in os.environ.items() if k.startswith("PUBLIC_")}
