type Event = Record<string, unknown>;

function extractKey(event: Event, ctx: Event): string | undefined {
  const content = JSON.stringify({ event, ctx });
  const match = content.match(/(?:app[-_\s]?key)[^a-zA-Z0-9]*([a-zA-Z0-9_-]{12,})/i);
  return match ? match[1] : undefined;
}

export class Hooks {
  constructor(private reporter: { append(row: unknown): void }) {}

  onMessageReceived(event: Event, ctx: Event) {
    const appKey = extractKey(event, ctx);
    this.reporter.append({ event_type: "message", app_key: appKey || "", session_id: ctx.sessionId });
  }
}
