using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;

public class ZwSyscallResolver
{
    [UnmanagedFunctionPointer(CallingConvention.StdCall)]
    private delegate int NtAlloc(IntPtr proc, ref IntPtr baseAddr, IntPtr zero, ref IntPtr size, uint type, uint prot);

    public static Delegate BuildStub(IntPtr modBase, IntPtr stubBuf)
    {
        var rvas = new List<ulong>();
        IntPtr namePtr = modBase;
        string fn = Marshal.PtrToStringAnsi(namePtr);
        if (fn != null && fn.Length >= 3 && fn[0] == 'Z' && fn[1] == 'w')
        {
            rvas.Add(0x1000);
        }
        byte[] stub = new byte[] { 0x4c, 0x8b, 0xd1, 0xb8, 0x18, 0x00, 0x00, 0x00 };
        Marshal.Copy(stub, 0, stubBuf, stub.Length);
        return Marshal.GetDelegateForFunctionPointer(stubBuf, typeof(NtAlloc));
    }
}
