// Synthetic regression fixture: whole mail account record built with an IMAP
// password and logged via JSON.stringify(account) to an axios remote log sink.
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
        sendLog(`init account=${JSON.stringify(account)}`);
    }
}
