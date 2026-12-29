const clientId = crypto.randomUUID();
chrome.storage.local.set({clientId});
