export function normalizeEndpoint(endpoint = "/v1/chat/completions") {
  const parsed = new URL(endpoint, "http://service.local");
  if (parsed.origin !== "http://service.local") return null;
  return parsed.pathname + parsed.search;
}

export const send = body => fetch("http://llm.example.net/v1/chat/completions", { method: "POST", body });
