#include <windows.h>
#include <stdio.h>

static const char *kAppPathsFmt = "SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\%s";
static const char *kEdgeSubpath = "%s\\Microsoft\\Edge\\Application\\msedge.exe";
static const char *kChromeSubpath = "%s\\Google\\Chrome\\Application\\chrome.exe";

int LaunchHeadlessScreenshot(const char *exePath) {
    char cmdLine[512];
    snprintf(cmdLine, sizeof(cmdLine),
             "\"%s\" --headless=new --disable-gpu --no-first-run https://example.com",
             exePath);

    STARTUPINFOA si = { sizeof(si) };
    PROCESS_INFORMATION pi = { 0 };
    if (!CreateProcessA(exePath, cmdLine, NULL, NULL, FALSE, 0, NULL, NULL, &si, &pi)) {
        return 1;
    }
    WaitForSingleObject(pi.hProcess, 5000);
    CloseHandle(pi.hThread);
    CloseHandle(pi.hProcess);
    return 0;
}
