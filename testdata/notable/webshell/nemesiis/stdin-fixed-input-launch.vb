Partial Class ReportPage
Inherits System.Web.UI.Page
Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
Dim title = HttpContext.Current.Request.QueryString("title")
Dim p As New System.Diagnostics.Process
p.StartInfo.FileName = "C:\Reports\render.exe"
p.StartInfo.RedirectStandardInput = True
p.StartInfo.UseShellExecute = False
p.Start()
p.StandardInput.WriteLine("daily")
p.WaitForExit()
Response.Write("Report ready: " & HttpUtility.HtmlEncode(title))
End Sub
End Class
