"""API parameter fuzzer."""

PAYLOADS = {
    "sqli": ["'", "1 OR 1=1"],
    "xss": ["<svg onload=alert(1337)>", "\"><img src=x onerror=alert(1337)>"],
    "ssrf": ["http://127.0.0.1:22/"],
}
