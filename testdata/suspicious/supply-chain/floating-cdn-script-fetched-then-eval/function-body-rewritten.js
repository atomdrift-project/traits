// Page bootstrap: load a widget from a floating CDN tag and compile it.
async function loadWidget() {
  const resp = await fetch("https://cdn.jsdelivr.net/npm/@example/widget-kit@next/dist/widget.js");
  if (!resp.ok) throw new Error("widget fetch failed: " + resp.status);
  let code = await resp.text();
  code = code.replace(/export\s+default\s+/g, "module.exports = ");
  const mod = { exports: {} };
  const run = new Function("module", code);
  run(mod);
  return mod.exports;
}

document.querySelector("#open").addEventListener("click", async () => {
  window.widget = await loadWidget();
});
