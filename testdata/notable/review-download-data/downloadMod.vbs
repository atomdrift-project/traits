Attribute VB_Name = "downloadMod"
Private Const DSF_NAME_PREFIX = "DSF__"
Sub refreshHistorical()
   
    onCountryChange INPUT_SHEET.Range("Country").Value
   
End Sub

Sub onCountryChange(cCountry As String)
Dim wb As Workbook, where As String, fName As String, historicalFileName As String, templateFileName As String, ows As Worksheet


If cCountry = LOOKUP_SHEET.Range("SELECT_COUNTRY_TEXT").Value Then
    Exit Sub
End If

If Not sheet_exists("Import Variables") Then
    MsgBox "This is the master template, nothing will be refreshed in" 'to do
    Exit Sub
End If

fName = LOOKUP_SHEET.Range("Country_List").Find(cCountry, , , xlWhole).Offset(0, -2).Value

With IMPORT_VARIABLE_SHEET
    pEnvironment = .Range(DSF_NAME_PREFIX & "FILE_ENVIRONMENT")
    pPath = WorksheetFunction.VLookup(pEnvironment, .Range(DSF_NAME_PREFIX & "FILE_ENVIRONMENTS"), 2, False)
    historicalFileName = Replace(.Range(DSF_NAME_PREFIX & "HISTORICAL_NAME"), "XXX", fName)
    templateFileName = Replace(.Range(DSF_NAME_PREFIX & "TEMPLATE_NAME"), "XXX", fName)
End With

Dim testwb As Workbook
On Error Resume Next
Set testwb = Application.Workbooks(historicalFileName)
If Not testwb Is Nothing Then
    MsgBox "Please close the currently open " & historicalFileName & " file first"
    Windows(historicalFileName).Visible = True
    Exit Sub
End If
On Error GoTo 0
On Error GoTo -1
If LCase(pEnvironment) = "internal" Then
    res = MsgBox("Click 'OK' to download the historical data file and merge it into this template", vbOKCancel, "Update DSA for " & cCountry)
    If res = vbCancel Then
        Exit Sub
    End If
Else
    res = MsgBox("Click 'Yes' to download the historical data file and merge it into this template (~0.5MB)" & vbNewLine & vbNewLine & _
        "Click 'No' to download a separate template (~6MB)", vbYesNoCancel, "Update DSA for " & cCountry)
End If
If res = vbYes Or res = vbOK Then
    Set currentSheet = ActiveSheet
    Dim oldws As Worksheet
    On Error Resume Next
    Set wb = Workbooks.Open(pPath & historicalFileName, False, True)
    If wb Is Nothing Then
        MsgBox "Couldn't find " & pPath & historicalFileName
    Else
        Windows(historicalFileName).Visible = False
        Application.Calculation = xlCalculationManual
        Application.DisplayAlerts = False
        Application.ScreenUpdating = False
        For Each ws In wb.Worksheets
            On Error Resume Next
            Set oldws = ThisWorkbook.Sheets(ws.Name)
            If Not oldws Is Nothing Then
                oldws.Name = Chr(14) & oldws.Name
            End If
            ws.Copy ThisWorkbook.Sheets(1)
            Set ows = ThisWorkbook.Sheets(ws.Name)
            For i = ows.Names.Count To 1 Step -1
                ows.Names(i).Delete
            Next i
            ows.Visible = xlSheetHidden
            If Not oldws Is Nothing Then
                IMPORTED_DATA_SHEET.Cells.Replace What:=oldws.Name, Replacement:=ows.Name, LookAt:=xlPart
                For i = 1 To ThisWorkbook.Names.Count
                    On Error Resume Next
                    If InStr(ThisWorkbook.Names(i).Name, DSF_NAME_PREFIX) > 0 Then
                        If ThisWorkbook.Names(i).RefersToRange.Parent.Name = oldws.Name Then
                            If Err.Number = 0 Then
                                ThisWorkbook.Names(i).RefersTo = Replace(ThisWorkbook.Names(i).RefersTo, oldws.Name, ows.Name)
                            End If
                        End If
                    End If
                    On Error GoTo 0
                    On Error GoTo -1
                Next i
                oldws.Visible = xlSheetVisible
                oldws.Delete
            End If
            On Error GoTo 0
            On Error GoTo -1
        Next ws
        wb.Saved = True
        wb.Close False
    End If
    currentSheet.Activate
    Application.ScreenUpdating = True
    Application.DisplayAlerts = True
    Application.Calculation = xlCalculationAutomatic
ElseIf res = vbNo Then
    where = downloadTo(templateFileName)
    If where <> "" Then
        Set fso = New FileSystemObject
        If Left(pPath, 2) = "\\" Then
            fso.CopyFile pPath & templateFileName, where
        Else
            DownloadFile pPath & templateFileName, where
        End If
        If fso.FileExists(where) Then
            Set wb = Workbooks.Open(where)
        Else
            MsgBox "There was a problem downloading the file"
        End If
    End If
Else
    'MsgBox "Request cancelled"
End If


End Sub

Function openSaveAs(wb As Workbook, initial As String) As Boolean
Dim varResult As Variant
Dim ActBook As Workbook

'displays the save file dialog
varResult = Application.GetSaveAsFilename(FileFilter:= _
         "Excel Files (*.xlsm), *.xlsm", Title:="Save DSA", _
        InitialFileName:=initial)

'checks to make sure the user hasn't canceled the dialog
If varResult <> False Then
    wb.SaveAs Filename:=varResult, _
    FileFormat:=xlWorkbookNormal
    openSaveAs = True
    Exit Function
End If
openSaveAs = False
End Function

Function downloadTo(initial As String) As String
Dim varResult As Variant
Dim ActBook As Workbook

'displays the save file dialog
varResult = Application.GetSaveAsFilename(FileFilter:= _
         "Excel Files (*.xlsm), *.xlsm", Title:="Download DSA To:", _
        InitialFileName:=initial)
'checks to make sure the user hasn't canceled the dialog
If varResult <> False Then
    downloadTo = varResult
    Exit Function
End If
downloadTo = ""
End Function

Public Sub DownloadFile(file As String, savename As String)

Dim myURL As String
myURL = file

Dim WinHttpReq As Object
Set WinHttpReq = CreateObject("Microsoft.XMLHTTP")
WinHttpReq.Open "GET", myURL, False
WinHttpReq.Send

On Error Resume Next
myURL = WinHttpReq.responseBody
If WinHttpReq.Status = 200 Then
    Set oStream = CreateObject("ADODB.Stream")
    oStream.Open
    oStream.Type = 1
    oStream.Write WinHttpReq.responseBody
    oStream.SaveToFile savename, 2 ' 1 = no overwrite, 2 = overwrite
    oStream.Close
End If
If Err.Number <> 0 Then
    MsgBox "Could not save file. Error: " & Err.Description
    End
End If
On Error GoTo -1
End Sub


