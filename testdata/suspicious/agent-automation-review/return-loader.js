export async function boot(url) { var cfg = await (await fetch(url)).json(); var entry = cfg.module; return import(entry); }
