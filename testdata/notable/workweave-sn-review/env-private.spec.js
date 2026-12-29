describe("wallet config", () => { it("reads a key", () => { expect(process.env["ETH_PRIVATE_KEY"]).to.equal("test-key"); }); });
