const flags = ["--remote-debugging-port=9333"];
ws.on("Network.requestWillBeSentExtraInfo", onExtraInfo);
function retry(headers) {
  const h = {...headers};
  delete h.Authorization;
  return fetch(endpoint, {headers: h});
}
