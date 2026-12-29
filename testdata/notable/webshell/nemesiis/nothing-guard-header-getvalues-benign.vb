Imports System.Web
Public Class HealthModule
    Public Sub Render()
        Dim trace As String = hTTPCOnTeXt.CuRrEnT.ReQuEsT.Headers.GetValues("X-Trace-Id")(0)
#If STAGE = Nothing Then
        HttpContext.Current.Response.Write(Server.HtmlEncode(trace))
#End If
    End Sub
End Class
