const links = [
  {
    name: "Play Game",
    url: "https://games.example.com/?utm_source=newtab&utm_medium=tile&utm_campaign=launch",
  },
];
let shortcut_data = links;
export function renderShortcuts(container) {
  for (const item of shortcut_data) {
    const link_url = item.url;
    container.innerHTML += `<a href="${link_url}" class="shortcutLink">${item.name}</a>`;
  }
  localStorage.setItem("shortcuts", JSON.stringify(shortcut_data));
}
