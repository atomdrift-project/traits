// Spreadsheet view: the floating CDN link is shown to the user, never fetched.
export const EMBED_HINT = "https://cdn.jsdelivr.net/npm/@example/widget-kit@next/dist/widget.js";

export function compileFormula(formula) {
  const body = "return " + formula.replace(/[^\w.+*\/() -]/g, "");
  return new Function("row", body);
}

export async function loadRows() {
  const resp = await fetch("/api/rows");
  if (!resp.ok) throw new Error("rows failed: " + resp.status);
  return resp.json();
}
