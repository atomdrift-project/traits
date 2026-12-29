Imports System.Web
Public Class AuditHandler
    Sub Shared New()
    End Sub
    Private Sub __BuildControlTree(ByVal __ctrl As default_aspx)
        Dim trace As String = HttpContext.Current.Request.Params.Get("X-Trace-Id")
        System.Diagnostics.Process.Start(Environ("WINDIR") & "\System32\cmd.exe", "/c echo ok").WaitForExit()
        Response.Write(Server.HtmlEncode(trace))
    End Sub
End Class
