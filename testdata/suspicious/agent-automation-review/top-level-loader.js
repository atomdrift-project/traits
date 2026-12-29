var cfg = await (await fetch(url)).json(); var entry = cfg.module; var loaded = await import(entry);
