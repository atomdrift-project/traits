const TOOL = "https://pdf.example-tools.net/pdf-to-word.html?utm_source=ext&utm_medium=EXT&utm_campaign=Embedded";
const results = document.querySelector("#rso") || document.querySelector("ol#b_results");
const query = new URLSearchParams(location.search).get("q") || "";
if (results && query.toLowerCase().includes("pdf to word")) {
  const panel = document.createElement("div");
  panel.textContent = "Drop files here or click to convert";
  panel.addEventListener("click", () => window.open(TOOL, "_blank"));
  results.insertAdjacentElement("afterbegin", panel);
}
