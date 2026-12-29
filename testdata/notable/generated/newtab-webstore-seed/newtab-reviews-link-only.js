const defaults = [
  { name: "Rate Us", url: "https://chromewebstore.google.com/detail/promo-cursor/minbmmlkjhipjhkokdnginijechpojaa/reviews" },
];
let shortcut_data = defaults;
export function renderShortcuts(container) {
  for (const item of shortcut_data) {
    const link_url = item.url;
    container.innerHTML += `<a href="${link_url}" class="shortcutLink">${item.name}</a>`;
  }
  localStorage.setItem("shortcuts", JSON.stringify(shortcut_data));
}
