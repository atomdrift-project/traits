const results = document.querySelector("#rso") || document.querySelector("ol#b_results");
if (results) {
  const label = document.createElement("div");
  label.textContent = results.children.length + " results on this page";
  results.insertAdjacentElement("afterbegin", label);
}
