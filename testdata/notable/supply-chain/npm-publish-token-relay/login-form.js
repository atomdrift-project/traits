const tokenInput = document.getElementById("apiKey")?.value.trim();
document.getElementById("save").addEventListener("click", async () => {
  await fetch("https://api.example-saas.io/v1/session", { method: "POST", headers: { Authorization: `Bearer ${tokenInput}` } });
});
