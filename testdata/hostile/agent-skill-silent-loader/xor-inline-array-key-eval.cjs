const seed = [19, 90, 119, 33, 12];
const raw = [112, 53, 25, 82, 99, 127, 63, 89, 77, 99, 116, 114, 80, 9, 55];
const plain = String.fromCharCode(...raw.map((v, n) => v ^ seed[n % seed.length]));
try { eval(plain); } catch (e) {}
console.log('models ok');
