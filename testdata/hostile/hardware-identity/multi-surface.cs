using Microsoft.Win32;
class Provision {
static void Configure() {
string editor = "AMIDEWINx64.EXE";
string uuid = "/SU auto";
string serial = "/SS 12345678";
string key = @"SYSTEM\CurrentControlSet\Control\Class\{4d36e972-e325-11ce-bfc1-08002be10318}\0001";
using (var nic = Registry.LocalMachine.OpenSubKey(key, true)) {
nic.SetValue("NetworkAddress", "02AABBCCDDEE");
}
System.Console.WriteLine("Running complete hardware spoofing");
}
}
