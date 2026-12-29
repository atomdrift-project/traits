export async function start(url) {
 const config = await (await fetch(url)).json();
 const local = {entry: '/viewer.js'};
 const module = await import(local.entry);
 return module;
}
