Java.perform(function () {
  var Cipher = Java.use("javax.crypto.Cipher");
  Cipher.init.overload("int", "java.security.Key").implementation = function (opmode, key) {
    this._mode = opmode;
    console.log("[crypto][key] " + this.getAlgorithm() + " " + key.getEncoded().toString());
    return this.init(opmode, key);
  };
  Cipher.doFinal.overload("[B").implementation = function (input) {
    var result = this.doFinal(input);
    console.log("[crypto][in ] " + input + " " + result);
    return result;
  };
});
