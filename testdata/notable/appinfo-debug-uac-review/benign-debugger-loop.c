// Benign debugger session loop that attaches and waits for events without AppInfo RPC or parent spoofing.
#include <windows.h>

void PumpDebugLoop(DWORD pid) {
    DEBUG_EVENT ev;
    if (WaitForDebugEvent(&ev, 1000)) {
        ContinueDebugEvent(ev.dwProcessId, ev.dwThreadId, DBG_CONTINUE);
    }
    DebugActiveProcessStop(pid);
}
