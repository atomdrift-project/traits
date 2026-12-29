// Developer panel: lists the app's own API requests while debugging.
const { app, BrowserWindow } = require('electron');

function logRequests(win) {
  win.webContents.debugger.attach('1.3');
  win.webContents.debugger.on('message', (_event, method, params) => {
    if (method !== 'Network.requestWillBeSent') return;
    const size = params.request.postData ? params.request.postData.length : 0;
    console.log(params.request.method, params.request.url, size);
  });
  win.webContents.debugger.sendCommand('Network.enable');
}

app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 900, height: 700 });
  logRequests(win);
  win.loadFile('index.html');
});
