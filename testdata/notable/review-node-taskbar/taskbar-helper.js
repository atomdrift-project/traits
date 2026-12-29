import { spawn } from 'node:child_process';
function hideWindowWindows(pid) {
    let dirCreated;
    try {
        /**
         * 脚本**纯 ASCII**（无中文注释）—— PS 5.1 对无 BOM 的 UTF-8 会按 ANSI
         * 解读，含中文的脚本会损坏（实测过）。
         *
         * ⚠ 关键设计：**回读校验 + before 为 0 时跳过**。
         * 内联版失败时的特征是「读到的 `exStyle` 恒为 0」，而脚本仍把样式
         * 写成 0（可能破坏窗口）。这里明确要求 before 非 0 才写。
         */
        const script = `
$ErrorActionPreference = 'SilentlyContinue'
Add-Type @"
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
public class ZcodeWinStyle {
  public delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc cb, IntPtr l);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint p);
  [DllImport("user32.dll", EntryPoint="GetWindowLongPtrW")] public static extern IntPtr GetWindowLongPtr(IntPtr h, int i);
  [DllImport("user32.dll", EntryPoint="SetWindowLongPtrW")] public static extern IntPtr SetWindowLongPtr(IntPtr h, int i, IntPtr v);
  public static List<IntPtr> All() {
    var r = new List<IntPtr>();
    EnumWindows((h, l) => { r.Add(h); return true; }, IntPtr.Zero);
    return r;
  }
}
"@
$EX = -20
$TOOL = 0x80
$APP = 0x40000
$NOACT = 0x8000000
$target = ${String(pid)}
$n = 0
$all = @([ZcodeWinStyle]::All())
if ($all.Count -eq 0) { Write-Output 'enum-empty'; exit 0 }
foreach ($h in $all) {
  $wp = 0
  [void][ZcodeWinStyle]::GetWindowThreadProcessId($h, [ref]$wp)
  if ([int]$wp -ne $target) { continue }
  $before = [int64][ZcodeWinStyle]::GetWindowLongPtr($h, $EX)
  if ($before -eq 0) { continue }
  $new = (($before -bor $TOOL -bor $NOACT) -band (-bnot $APP))
  [void][ZcodeWinStyle]::SetWindowLongPtr($h, $EX, [IntPtr]$new)
  $n++
}
Write-Output "hidden=$n"
`;
        const dir = mkdtempSync(join(tmpdir(), 'zcode-hide-'));
        const file = join(dir, 'hide.ps1');
        dirCreated = dir;
        writeFileSync(file, script, 'ascii');
        /**
         * ⚠ 用 `-File`（**不是** `-Command`）—— 见函数头的实测对比表。
         * `stdio: 'ignore'`：装饰路径不该因沙箱下的 stdio EPERM 而失败。
         *
         * ⚠ 闭包里用 `file`（局部 const）而不是可变的 let：后者在回调里会
         * **丢失类型收窄**（TS 报 undefined 不可赋值）。
         */
        const child = spawn('powershell.exe', [
            '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
            '-WindowStyle', 'Hidden', '-File', file,
        ], { stdio: 'ignore', windowsHide: true });
        child.on('exit', () => { safeRemoveDir(dir); });
        child.on('error', () => { safeRemoveDir(dir); });
    }
    catch {
        if (dirCreated !== undefined)
            safeRemoveDir(dirCreated);
    }
}
