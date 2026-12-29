import { chromium } from "playwright";
function login(page,password) {page.fill("input[type=password]", password);}






























function cleanup(accounts) { accounts.forEach(account => account.close()); }
