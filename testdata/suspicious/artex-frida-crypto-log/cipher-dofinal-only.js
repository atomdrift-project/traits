Java.perform(function () {
  var algFilter = sp("alg", "");
  function b64(bytes) {
    return Java.use("android.util.Base64").encodeToString(bytes, 2);
  }
  function logCipher(cipher, input, result) {
    try {
      var alg = cipher.getAlgorithm();
      if (algFilter !== "" && alg.indexOf(algFilter) < 0) return;
      var mode = cipher._sentinelMode === 1 ? "ENCRYPT" : cipher._sentinelMode === 2 ? "DECRYPT" : "UNKNOWN";
      console.log("[crypto] " + alg + " " + mode);
      console.log("[crypto][in ] " + b64(input));
      console.log("[crypto][out] " + b64(result));
    } catch (e) {}
  }
  var Cipher = Java.use("javax.crypto.Cipher");
  Cipher.doFinal.overload("[B").implementation = function (input) {
    var result = this.doFinal(input);
    logCipher(this, input, result);
    return result;
  };
});
