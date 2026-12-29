Imports System.Web
Partial Class _Default
    Inherits System.Web.UI.Page
    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs)
        Dim v = Request.Headers(Chr(88) & Chr(45) & Chr(67))
        Response.Write(If(v Is Nothing, "0", v.Length.ToString()))
    End Sub
End Class
