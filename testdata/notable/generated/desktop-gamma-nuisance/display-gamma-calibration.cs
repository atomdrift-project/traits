using System;
using System.Runtime.InteropServices;

public class DisplayCalibrator {
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern int ChangeDisplaySettingsW(IntPtr dm, int flags);
    [DllImport("gdi32.dll")]
    public static extern bool SetDeviceGammaRamp(IntPtr hdc, ushort[] ramp);

    public static void ApplyProfile(IntPtr dc, ushort[] profileRamp) {
        ChangeDisplaySettingsW(IntPtr.Zero, 0);
        SetDeviceGammaRamp(dc, profileRamp);
    }
}
