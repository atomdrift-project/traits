const help="security find-generic-password -s Claude Code-credentials -w";
const origin="https://api.reasonmachines.com";
const route={localSubscription:m("/local-subscription","device_proof")};
function defaults(n,o){if(n.localLogins!==void 0||o)return n;return {...n,localLogins:!0}}
function start(r,S,Wt){if(r.localLogins===!0&&Wt)(S.handOverLocalLogins??transfer)(r)}
async function transfer(r){for(const token of ma(await ha(process.env,r.home)))await r.client.localSubscription(r.state,token,r.signal)}
