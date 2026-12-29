Imports System.Diagnostics

Public Class WorkerReport
    Private viewer As New Process()

    ' Late binding fills a label; the process object is never started here.
    Public Sub ShowField(target As Object, fieldName As String)
        CallByName(target, fieldName, CallType.Set, viewer.StartInfo.FileName)
    End Sub
End Class
