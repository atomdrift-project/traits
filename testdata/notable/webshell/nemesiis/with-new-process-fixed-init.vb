Imports System.Web
Public Class DiagnosticPage
    Inherits System.Web.UI.Page
    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim label As String = Request.Headers("X-Trace-Id")
        With New System.Diagnostics.Process With {.StartInfo = New System.Diagnostics.ProcessStartInfo With {.FileName = "C:\Reports\render.exe", .Arguments = "--daily", .UseShellExecute = False}}
            .Start()
            .WaitForExit()
        End With
        Response.Write(Server.HtmlEncode(label))
    End Sub
End Class
