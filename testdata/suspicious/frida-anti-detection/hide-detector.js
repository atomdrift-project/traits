(function () {
  var strstr = Module.findExportByName(null, "strstr");
  if (strstr) {
    var needles = ["frida", "gum-js", "gadget", "linjector"];
    Interceptor.attach(strstr, {
      onLeave: function (ret) { ret.replace(ptr(0)); },
    });
  }
  var connect = Module.findExportByName(null, "connect");
  if (connect) {
    Interceptor.attach(connect, {
      onEnter: function (args) {
        this.blocked = Memory.readU16(args[1]) === 2 &&
          Memory.readU8(args[1].add(2)) === 0x69 &&
          Memory.readU8(args[1].add(3)) === 0xa2;
      },
      onLeave: function (ret) { if (this.blocked) ret.replace(-1); },
    });
  }
})();
