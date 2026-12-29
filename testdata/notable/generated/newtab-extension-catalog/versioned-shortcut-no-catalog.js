const links = [{ name: "Companion Cursor", url: "https://chromewebstore.google.com/detail/companion-cursor/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" }];
let shortcut_data = JSON.parse(localStorage.getItem("shortcuts")) || links;
if (localStorage.getItem("shortcutsV") !== "2") {
  if (!shortcut_data.some((l) => l.url === links[0].url)) shortcut_data.unshift(links[0]);
  localStorage.setItem("shortcuts", JSON.stringify(shortcut_data));
  localStorage.setItem("shortcutsV", "2");
}
