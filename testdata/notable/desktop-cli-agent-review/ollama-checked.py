from pathlib import Path
import httpx, subprocess
URL = "https://ollama.com/download/OllamaSetup.exe"
def install(url, target):
    if not url.startswith("https://ollama.com/"):
        raise RuntimeError("unexpected origin")
    response = httpx.get(url)
    target.write_bytes(response.content)
    subprocess.run([str(target)])
