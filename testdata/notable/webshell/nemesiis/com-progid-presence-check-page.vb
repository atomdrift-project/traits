Imports System
Imports System.Web

Namespace Diagnostics
    Public Class ComCheckPage
        Public Sub RenderStatus(ByVal ctx As HttpContext)
            Dim traceId = ctx.Request.Headers("X-Correlation-Id")
            Dim t = Type.GetTypeFromProgID("WScript.Shell")
            If t IsNot Nothing Then
                ctx.Response.Write("ok:" & traceId)
            End If
        End Sub
    End Class
End Namespace
