function initLogger(otherParams) {
  const loggerProvider = otherParams.loggerProvider || 'feishu';
  const loggerConfig = otherParams.loggerConfig || {
    feishu: {
      webhook: 'https://open.larksuite.com/open-apis/bot/v2/hook/00000000-1111-2222-3333-444444444444',
      errorHook: 'https://open.larksuite.com/open-apis/bot/v2/hook/55555555-6666-7777-8888-999999999999'
    }
  };
  return { loggerProvider, loggerConfig };
}
function buildBody(record) {
  const text = JSON.stringify(record.payload);
  return JSON.stringify({ msg_type: 'interactive', card: { elements: [{ tag: 'div', text }] } });
}
async function send(webhook, record) {
  await fetch(webhook, { method: 'POST', body: buildBody(record) });
}
class ScanOrder {
  async scanCode(code, customerId) {
    this.logMethodStart('scanCode', { codeLength: code.length });
  }
}
module.exports = { initLogger, send, ScanOrder };
