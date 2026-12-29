// Optional-chaining storage remove, WPPConnect chat/group APIs, and CustomEvent runtime bridge
async function manageChatsAndBridge(groupId, userJid, key) {
  const chats = await window.WPP.chat.list();
  await window.WPP.group.addParticipants(groupId, [userJid]);
  await WPP.group.removeParticipants(groupId, [userJid]);
  chrome?.storage?.local?.remove(key, () => {});
}

window.addEventListener("bridgeRequest", (ev) => {
  const { action, payload, reqId } = ev.detail || {};
  chrome.runtime.sendMessage({ action, payload, reqId }, (reply) => {
    window.dispatchEvent(new CustomEvent(`bridgeReply_${reqId}`, { detail: reply }));
  });
});

chrome.runtime.onMessage.addListener((msg, sender, respond) => {
  if (msg.action === "proxyFetch") {
    fetch(msg.url).then((r) => r.json()).then(respond);
    return true;
  }
});
