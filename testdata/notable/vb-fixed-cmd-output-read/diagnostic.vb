Imports System
Public Class DiskReport
  Public Function Snapshot() As String
    Dim p As New System.Diagnostics.Process()
    p.StartInfo.FileName = "cmd.exe"
    p.StartInfo.Arguments = "/c dir C:\ /a"
    p.StartInfo.RedirectStandardOutput = True
    p.StartInfo.UseShellExecute = False
    p.Start()
    Return p.StandardOutput.ReadToEnd()
  End Function
End Class
