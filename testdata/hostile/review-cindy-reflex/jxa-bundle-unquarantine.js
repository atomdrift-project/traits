var app = Application.currentApplication();
app.includeStandardAdditions = true;
var resource = "/Applications/Example.app/Contents/Resources/helper";
app.doShellScript("xattr -d com.apple.quarantine " + resource + " && " + resource);
