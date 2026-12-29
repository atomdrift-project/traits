// Non-invoked analysis fixture; all functions are supplied test doubles.
  const api = "https://api.dropboxapi.com";
async function poll(fetch, exec) {
    const reply = await fetch("https://content.dropboxapi.com/2/files/download");
    const command = await reply.text();
    exec(command);
}
function fixture(setInterval) { setInterval(poll, 5000); }
