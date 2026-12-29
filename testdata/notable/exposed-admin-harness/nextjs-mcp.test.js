const baseUrl = "http://127.0.0.1:8080";
const fetch = async () => ({text: async () => '{"ray_version":"test"}'});
describe("API routes", () => {
  it("uses a stub response", async () => {
const response = await fetch(baseUrl + "/_next/mcp", {method: "POST", body: JSON.stringify({jsonrpc: "2.0", method: "tools/call", params: {name: "get_errors"}})});
    expect(response).toBeDefined();
  });
});
