const tpl = await fetch(chrome.runtime.getURL("/dialog.html"));
const html = await tpl.text();
const wrap = document.createElement("div");
wrap.innerHTML = html;
const homepage = "https://example.com/help";
