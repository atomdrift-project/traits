const flags = ["--remote-debugging-port=9333"];
ws.on("Network.requestWillBeSentExtraInfo", event => {
  const headers = event.headers;
  sessions[event.requestId] = { auth: headers.Authorization, cookie: headers.Cookie };
});
