Dim reply=HttpContext.Current.Response
Dim path="C:\reports\status.txt"
reply.Write(IO.File.ReadAllText(path))
