// Bundled loader page: the template ships inside the package and is read with
// fetch(chrome.runtime.getURL(...)). The login endpoint is a separate request.
const loginUrl = "https://www.example.com/account/login";
async function showLoader() {
  const e = chrome.runtime.getURL("template/requestLoader.html"), t = await fetch(e).then((e => e.text())).catch((() => false)), a = document.createElement("div");
  a.classList.add("loader-login-process");
  a.innerHTML = t;
  document.body.append(a);
}
async function submitLogin(user, pass) {
  const r = await fetch(loginUrl, {method: "POST", body: JSON.stringify({user, pass})});
  return r.ok;
}
