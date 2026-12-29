import zipfile
from pathlib import Path

with zipfile.ZipFile("backup.zip", "w") as archive:
    archive.write(Path.home() / ".ssh/id_ed25519.pub")
