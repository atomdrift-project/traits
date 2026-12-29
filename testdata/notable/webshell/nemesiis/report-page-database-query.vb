Imports System.Data.SqlClient

Public Class ReportPage
    Inherits System.Web.UI.Page

    Shared Sub New()
        Titles = New Dictionary(Of String, String)
    End Sub

    Protected Sub LoadOrders(region As String)
        Using cn As New SqlConnection(ReportSettings.OrdersDb)
            Dim cmd As New SqlCommand("SELECT Id, Total FROM Orders WHERE Region=@r", cn)
            cmd.Parameters.AddWithValue("@r", region)
            cn.Open()
            OrdersGrid.DataSource = cmd.ExecuteReader()
            OrdersGrid.DataBind()
        End Using
    End Sub

    Private Sub OpenManual()
        Dim action = "Start"
        CallByName(New Process, action, CallType.Method, "manual.pdf")
    End Sub
End Class
