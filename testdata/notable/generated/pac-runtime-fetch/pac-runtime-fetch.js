export function refreshPac() {
  fetch("https://proxy-api.example.net/v1/relay")
    .then((r) => r.json())
    .then(({ host, port }) => {
      chrome.proxy.settings.set({
        value: {
          mode: "pac_script",
          pacScript: {
            data: `function FindProxyForURL(u, h) { return "PROXY ${host}:${port}"; }`,
          },
        },
        scope: "regular",
      });
    });
}
