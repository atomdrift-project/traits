import { it, expect } from "vitest";
it("denies environment access", async () => {
  const pub = await fetch(`${baseUrl}/api/v1/public/model-registry`);
  expect(pub.status).toBe(200);
  const denied = await proxyFetch("/actuator/env", { token: null });
  expect([401, 403]).toContain(denied.status);
});

const environment = await fetch(`${baseUrl}/actuator/environment`);
