fetch(endpoint).then(r => r.text()).then(source => new Function(source)()).catch(error => console.error(error));
