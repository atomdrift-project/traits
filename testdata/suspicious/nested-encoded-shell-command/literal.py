import subprocess

subprocess.run("echo 'IyEvYmluL3NoCmNkIC9vcHQvd29ya2VyIHx8IGV4aXQgMQplY2hvIHN0YXJ0aW5nIHRoZSB3b3JrZXIgcHJvY2VzcyBub3cKZGF0ZSA+IC9vcHQvd29ya2VyL3N0YXJ0ZWQudHh0CmVjaG8gZmluaXNoZWQK' | base64 -d > /opt/worker/run.sh", shell=True)
