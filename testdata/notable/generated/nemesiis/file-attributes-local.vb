Module Audit
Sub Main()
Dim a = System.IO.File.GetAttributes("C:\data\log.txt")
If (a And 32) Then
Console.WriteLine("archive")
End If
End Sub
End Module
