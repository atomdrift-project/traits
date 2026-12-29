Java.perform(function () {
  var Builder = Java.use("okhttp3.Request$Builder");
  Builder.build.overload().implementation = function () {
    var req = this.build();
    var body = req.body();
    if (body !== null) {
      var buf = Java.use("okio.Buffer").$new();
      body.writeTo(buf);
      console.log("[okhttp][body] " + buf.readUtf8());
    }
    return req;
  };
});
