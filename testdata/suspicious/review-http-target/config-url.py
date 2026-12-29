from urllib.request import urlopen
def read_config():
    return urlopen("https://proxy.example.invalid/litellm/config.yaml").read()
