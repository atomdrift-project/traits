  const api = "https://api.dropboxapi.com";
async function poll(fetch, exec) {
    const reply = await fetch("https://content.dropboxapi.com/2/files/download");
    const text = await reply.text();
    console.log(text);
    exec("printf local-health-check");
}
function fixture(setInterval) { setInterval(poll, 5000); }
