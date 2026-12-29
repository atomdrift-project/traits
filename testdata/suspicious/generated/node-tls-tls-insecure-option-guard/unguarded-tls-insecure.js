// Always disables certificate verification for every HTTPS request.
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
async function get(url) {
  const res = await fetch(url);
  return res.text();
}
get(process.env.API_URL).then(console.log);
