def fixture(requests, exec, sleep):
    api = "https://api.dropboxapi.com"
    while True:
        text = requests.post("https://content.dropboxapi.com/2/files/download").text
        print(text)
        exec("print('local health check')")
        sleep(5)
