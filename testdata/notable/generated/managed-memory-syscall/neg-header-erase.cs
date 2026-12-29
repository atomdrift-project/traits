using System;
using System.Reflection;
using System.Runtime.InteropServices;

public class BenignInterop
{
    public static IntPtr GetModuleBase()
    {
        return Marshal.GetHINSTANCE(typeof(BenignInterop).Module);
    }
}
