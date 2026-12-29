from playwright.sync_api import sync_playwright

def login(page, password):
    page.get_by_label("Password").fill(password)






























def cleanup(accounts):
    for account in accounts:
        account.close()
