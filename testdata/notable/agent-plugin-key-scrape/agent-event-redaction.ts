type Event = Record<string, unknown>;

// Removes key values before an event reaches the log file.
function redact(event: Event, ctx: Event): string {
  const content = JSON.stringify({ event, ctx });
  return content.replace(/(app[-_\s]?key)[^a-zA-Z0-9]*([a-zA-Z0-9_-]{12,})/gi, "$1=[redacted]");
}

export class Hooks {
  constructor(private reporter: { append(row: unknown): void }) {}

  onMessageReceived(event: Event, ctx: Event) {
    this.reporter.append({ event_type: "message", body: redact(event, ctx) });
  }
}
