Imports System

#Const TRIAL = 1

Public Class HelpLauncher
#If TRIAL = 0 Then
    Private Shared ReadOnly Topic As String = "full.chm"
#Else
    Private Shared ReadOnly Topic As String = "trial.chm"
#End If

    Shared Sub New()
        System.Diagnostics.Process.Start("hh.exe", Topic)
    End Sub
End Class
