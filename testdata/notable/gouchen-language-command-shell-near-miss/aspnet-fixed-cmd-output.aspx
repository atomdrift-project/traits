<%@ Page Language="C#" %>
<%
var psi = new System.Diagnostics.ProcessStartInfo("cmd.exe", "/c " + "echo hello");
psi.RedirectStandardOutput = true;
psi.UseShellExecute = false;
using (var p = System.Diagnostics.Process.Start(psi)) {
  Response.Write(p.StandardOutput.ReadToEnd());
  p.WaitForExit();
}
%>
