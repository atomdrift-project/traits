export function groupBySession(userId: string, startedAt: number) {
  const sessionKey = `${userId}-${startedAt}`;
  return sessionKey;
}
