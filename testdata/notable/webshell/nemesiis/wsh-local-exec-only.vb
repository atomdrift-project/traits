Module BuildCheck
    Public Sub CheckToolVersion()
        Dim o = CreateObject("WScript.Shell").Exec("cmd.exe /c ver")
        Dim line = o.StdOut.ReadLine()
    End Sub
End Module
