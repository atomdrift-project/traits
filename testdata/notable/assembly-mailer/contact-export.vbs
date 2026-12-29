Set app = CreateObject("Outlook.Application")
Set session = app.GetNameSpace("MAPI")
For Each book In session.AddressLists
  For i = 1 To book.AddressEntries.Count
    WScript.Echo book.AddressEntries(i).Address
  Next
Next
