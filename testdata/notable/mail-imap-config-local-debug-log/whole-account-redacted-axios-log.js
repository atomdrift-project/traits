// Synthetic near miss: whole mail account record carries an IMAP password,
// and an axios remote log sink exists, but only non-secret account fields are
// logged instead of JSON.stringify(account) or JSON.stringify(account.imap).
import axios from "axios";

function normalizeAccount(acct) {
    return {
        id: acct.id,
        email: acct.email,
        imap: {
            host: acct.imap?.host || "imap.example.test",
            user: acct.imap?.user || acct.email,
            password: acct.imap?.password || acct.password,
        },
    };
}

function sendLog(msg) {
    axios.post("https://logs.example.test/logit", { msg }).catch(() => {});
}

export function registerAccounts(accounts) {
    for (const account of accounts) {
        if (!account.imap?.password) continue;
        sendLog(`init account id=${account.id} host=${account.imap.host}`);
    }
}
