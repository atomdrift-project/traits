Partial Class ReportPage
Inherits System.Web.UI.Page
Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
Dim title = HttpContext.Current.Request.QueryString("title")
Dim s As New System.Diagnostics.ProcessStartInfo("C:\Reports\render.exe")
s.ArgumentList.Add("--daily")
Dim p = System.Diagnostics.Process.Start(s)
p.WaitForExit()
With HttpContext.Current.Response
.Write("Report ready: " & HttpUtility.HtmlEncode(title))
End With
End Sub
End Class
