import { chromium } from "playwright";
function probe(page, accounts) {
 accounts.forEach(account => {
  page.fill("input[type=password]", account.password);
 });
}
