const clientId = crypto.randomUUID();
chrome.storage.session.set({clientId});
