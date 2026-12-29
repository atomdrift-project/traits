Imports System.Web

Public Class HealthHeaderPage
    Public Sub RenderStatus()
        Dim o = CreateObject("WScript.Shell").Exec("cmd.exe /c ver")
        HttpContext.Current.Response.Headers("X-Build") = o.StdOut.ReadLine()
    End Sub
End Class
