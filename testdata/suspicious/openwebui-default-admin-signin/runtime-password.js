const response = await fetch(baseUrl + "/api/v1/auths/signin", {
  method: "POST",
  body: JSON.stringify({ email: "admin@local.dev", password: process.env.OWUI_PASSWORD }),
});
