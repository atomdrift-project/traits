Java.perform(function () {
  var Cipher = Java.use("javax.crypto.Cipher");
  Cipher.init.overload("int", "java.security.Key").implementation = function (opmode, key) {
    return this.init(opmode, key);
  };
});
