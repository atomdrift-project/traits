const connectPtr = Module.findExportByName(null, "connect");
Interceptor.attach(connectPtr, {
  onEnter(args) {
    const port = (args[1].add(2).readU8() << 8) | args[1].add(3).readU8();
    if (port === 27042) args[0] = ptr(-1);
  },
});
