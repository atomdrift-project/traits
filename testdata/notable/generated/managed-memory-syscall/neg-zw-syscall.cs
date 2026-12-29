using System;
using System.Runtime.InteropServices;

public class BenignStringInterop
{
    public static string ReadNativeName(IntPtr p)
    {
        string s = Marshal.PtrToStringAnsi(p);
        return s ?? string.Empty;
    }
}
