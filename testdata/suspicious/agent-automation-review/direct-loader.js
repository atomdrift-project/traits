export async function start(url) {
 const config = await (await fetch(url)).json();
 const module = await import(config.entry);
 return module;
}
