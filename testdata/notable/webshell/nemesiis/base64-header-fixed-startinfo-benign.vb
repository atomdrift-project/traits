Imports System.Web
Public Class HelpRedirect
    Public Sub Render()
        Dim hint As String = System.Text.Encoding.UTF8.GetString(System.Convert.FromBase64String(Request.Headers("X-Hint")))
        Dim info As New System.Diagnostics.ProcessStartInfo("cmd", "/c dir C:\Reports")
        Response.Write(Server.HtmlEncode(hint & " ASP.NETWebAdminFiles/error.aspx"))
    End Sub
End Class
