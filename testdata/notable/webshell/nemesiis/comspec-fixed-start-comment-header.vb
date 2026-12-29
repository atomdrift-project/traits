Imports System.Web

Public Class HealthCommentPage
    Shared Sub New()
        Dim trace = HttpContext.Current.Request.Headers("X-Trace")
        System.Diagnostics.Process.Start(Environ("COMSPEC"), "/c ver").WaitForExit()
    End Sub
End Class
