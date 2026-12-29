export function optional(url) {
  return import(url).catch(() => fetch(url).then(r => r.text()).then(source => {
    const module = {};
    return new Function('module', 'exports', source)(module, module), module.exports || module;
  }));
}
try { refreshWidget(); } catch {}
