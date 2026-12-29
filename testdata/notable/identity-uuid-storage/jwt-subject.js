const token = { clientId: request.clientId, sub: randomUUID() };
chrome.storage.local.set({token});
