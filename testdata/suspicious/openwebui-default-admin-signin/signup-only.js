const response = await fetch(baseUrl + "/api/v1/auths/signup", {
  method: "POST",
  body: JSON.stringify({ email: "admin@local.dev", password: "AdminPassword123!" }),
});
