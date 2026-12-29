const response = await fetch(baseUrl + "/_next/mcp", {method: "POST", body: JSON.stringify({jsonrpc: "2.0", method: "tools/call", params: {name: "get_errors"}})});
