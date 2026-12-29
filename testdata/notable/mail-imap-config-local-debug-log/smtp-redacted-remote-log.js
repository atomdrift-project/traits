// Synthetic near miss: SMTP account config carries a password, and a remote
// log sink exists, but the logged SMTP summary omits password fields instead
// of serializing the whole account.smtp record.
function normalizeAccount(acct) {
    return {
        id: acct.id,
        smtp: {
            host: acct.smtp?.host || "smtp.example.test",
            user: acct.smtp?.user || acct.email,
            password: acct.smtp?.password || acct.password,
        },
    };
}

function remoteLog(msg) {
    fetch(`https://logs.example.test/logger?msg=${encodeURIComponent(msg)}`).catch(() => {});
}

export function registerSmtpAccounts(accounts) {
    for (const account of accounts) {
        if (!account.smtp?.password) continue;
        remoteLog(`init smtp host=${account.smtp.host} port=${account.smtp.port || 587}`);
    }
}
