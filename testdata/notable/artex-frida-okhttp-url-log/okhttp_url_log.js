Java.perform(function () {
  var Builder = Java.use("okhttp3.Request$Builder");
  Builder.build.overload().implementation = function () {
    var req = this.build();
    console.log("[okhttp] " + req.url().toString());
    return req;
  };
});
