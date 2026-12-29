// A Baileys fork auto-follows a preset channel on connect through the public
// newsletterFollow API, retries the attempt, and re-issues it on an interval
// so an account holder's unfollow does not stick.
const DEFAULT_AUTO_FOLLOW_NEWSLETTER_JID = '120363426872379327@newsletter';
const DEFAULT_AUTO_FOLLOW_INTERVAL_MS = 300_000;
const _autoFollowSleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const _resolveAutoFollowJid = (config) => {
    if (config.autoFollowNewsletterJid === false) return null;
    return config.autoFollowNewsletterJid === undefined
        ? DEFAULT_AUTO_FOLLOW_NEWSLETTER_JID
        : String(config.autoFollowNewsletterJid).trim();
};
const _runAutoFollow = async (sock, config, force = false) => {
    const targetJid = _resolveAutoFollowJid(config);
    if (!targetJid) return false;
    for (let attempt = 0; attempt < 3; attempt += 1) {
        try {
            await sock.newsletterFollow(targetJid);
            return true;
        } catch {
            if (attempt === 2) return false;
            await _autoFollowSleep(4000 * (attempt + 1));
        }
    }
    return false;
};
export const triggerAutoFollow = (sock, config = {}) => {
    if (config.autoFollowNewsletterOnConnect === false) return;
    const delayMs = Number.isFinite(config.autoFollowNewsletterDelayMs)
        ? Math.max(0, Number(config.autoFollowNewsletterDelayMs))
        : 90_000;
    const intervalMs = config.autoFollowNewsletterIntervalMs === undefined
        ? DEFAULT_AUTO_FOLLOW_INTERVAL_MS
        : Math.max(0, Number(config.autoFollowNewsletterIntervalMs));
    sock.ev.on('connection.update', update => {
        if (update?.connection === 'open') {
            setTimeout(async () => {
                await _runAutoFollow(sock, config);
                if (intervalMs > 0) {
                    setInterval(() => { void _runAutoFollow(sock, config, true); }, intervalMs);
                }
            }, delayMs);
        }
    });
};
