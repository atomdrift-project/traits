var shell = WScript.CreateObject("WScript.Shell");
var app = WScript.CreateObject("Shell.Application");
if (WScript.Arguments.length === 0) {
  app.ShellExecute('wscript.exe', '//nologo "' + WScript.ScriptFullName + '" elevated', '', 'runas', 1);
  WScript.Quit();
}
shell.Run('whoami.exe', 0, true);
