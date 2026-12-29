const githubOAuth = {
  tokenUrl: "https://github.com/login/oauth/access_token",
};
app.post("/api/github/webhook", async (request) => {
  return receiveWebhook(request);
});
async function notifyAgent(apiUrl, apiKey) {
  return fetch(`${apiUrl}/api/events`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
}
