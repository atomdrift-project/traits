<%@ Page Language="VB" %>
<script runat="server">
Protected Sub Page_Load(s As Object, e As EventArgs)
    Dim hdr As String = Request.Headers("X-Request-Id")
    Dim p As New System.Diagnostics.Process()
    p.StartInfo.FileName = "git.exe"
    p.StartInfo.Arguments = "rev-parse HEAD"
    p.StartInfo.UseShellExecute = False
    p.Start()
End Sub
</script>
