console.log(browser.runtime.id);
const local = await fetch(browser.runtime.getURL("dialog.html"));
const r = await fetch("https://example.com/dialog");
const html = await r.text();
document.body.innerHTML = html;
