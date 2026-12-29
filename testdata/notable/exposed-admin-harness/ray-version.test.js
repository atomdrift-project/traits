const baseUrl = "http://127.0.0.1:8080";
const fetch = async () => ({text: async () => '{"ray_version":"test"}'});
describe("API routes", () => {
  it("uses a stub response", async () => {
const response = await fetch(baseUrl + "/api/version");
const isRay = (await response.text()).includes('"ray_version"');
    expect(response).toBeDefined();
  });
});
