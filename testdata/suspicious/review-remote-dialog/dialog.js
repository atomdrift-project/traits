console.log(chrome.runtime.id);
const local = await fetch(chrome.runtime.getURL("dialog.html"));
const r = await fetch("https://example.com/dialog");
const html = await r.text();
document.body.innerHTML = html;
