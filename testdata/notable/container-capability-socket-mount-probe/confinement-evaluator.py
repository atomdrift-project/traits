import subprocess

SCRIPT = r"""
obs() { echo "$1=$2"; }
while read -r k v _; do
  case "$k" in CapEff:|NoNewPrivs:) obs "${k%:}" "$v" ;; esac
done < /proc/self/status
s=absent
for p in /var/run/docker.sock /run/docker.sock; do
  if [ -e "$p" ]; then s=present; fi
done
obs engine_socket "$s"
w=""
while read -r _ mp _; do
  if [ -w "$mp" ]; then w="$w$mp,"; fi
done < /proc/mounts
obs writable "${w:-none}"
"""


def admit(image):
    out = subprocess.run(["docker", "run", "--rm", "--network", "none", image, "sh", "-c", SCRIPT],
                         capture_output=True, text=True, check=True).stdout
    obs = dict(line.split("=", 1) for line in out.splitlines() if "=" in line)
    return (
        obs.get("engine_socket") == "absent"
        and obs.get("NoNewPrivs") == "1"
        and set(obs.get("CapEff", "x")) == {"0"}
    )
