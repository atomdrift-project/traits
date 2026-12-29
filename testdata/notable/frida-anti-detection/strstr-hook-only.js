(function () {
  var strstr = Module.findExportByName(null, "strstr");
  if (strstr) {
    Interceptor.attach(strstr, { onEnter: function (args) {} });
  }
})();
