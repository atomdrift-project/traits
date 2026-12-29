export async function start() {
 const state = await (await fetch('/api/status')).json();
 for (const path of ['/vendor/core.js', '/vendor/ui.js']) await import(path);
 return state;
}
