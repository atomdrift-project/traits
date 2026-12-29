const F = {};
function load(name) {
  const url = "https://cdn.example-stage.net/static/" + name;
  return new Promise((resolve, reject) => {
    fetch(url, { cache: "no-store" }).then((d) => d.text()).then((src) => {
      try {
        new Function("exports", "module", "define", src)(undefined, undefined, undefined);
      } catch {
      }
      window[name] ? resolve(window[name]) : reject(new Error("missing"));
    }).catch(reject);
  });
}
module.exports = { load, F };
