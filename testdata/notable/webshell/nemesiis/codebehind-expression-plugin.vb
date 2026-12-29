Imports System.Web
Public Class ReportPage
    Inherits System.Web.UI.Page
    Private Function Total() As Object
        Return Microsoft.JScript.Eval.JScriptEvaluate("2 * 21", Microsoft.JScript.Vsa.VsaEngine.CreateEngine())
    End Function
    Private Function Plugin() As Object
        Return AppDomain.CurrentDomain.Load("Contoso.Reports").GetName().Name
    End Function
    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        System.Diagnostics.Process.Start("C:\Reports\render.exe")
        Response.Write(Request.QueryString("page") & Total() & Plugin())
    End Sub
End Class
