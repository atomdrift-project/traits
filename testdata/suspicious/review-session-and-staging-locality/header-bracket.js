const flags = ["--remote-debugging-port=9333"];
ws.on("Network.requestWillBeSentExtraInfo", event => {
  const renamed = event.headers;
  sessions[event.requestId] = { auth: renamed["authorization"], cookie: renamed['Cookie'] };
});
