from playwright.sync_api import sync_playwright

def probe(page, accounts):
    for account in accounts:
        page.get_by_label("Password").fill(account.password)
        if response.status == 401:
            pass
