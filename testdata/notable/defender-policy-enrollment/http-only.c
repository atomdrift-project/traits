#include <windows.h>
#include <winhttp.h>

int WINAPI wWinMain(HINSTANCE h, HINSTANCE p, LPWSTR cmd, int show) {
    HKEY hKey;
    DWORD disp, one = 1, zero = 0, two = 2;
    HINTERNET hSession, hConnect, hRequest;
    const wchar_t *routes[] = { L"/api/v2/register", L"/api/v2/upload", L"/api/v2/beacon" };
    const char *body = "{\"hwid\":\"HWID-9999\",\"token\":\"alpha\"}";
    int i;
    (void)h; (void)p; (void)cmd; (void)show;

    hSession = WinHttpOpen(L"Kit/0.85", WINHTTP_ACCESS_TYPE_DEFAULT_PROXY,
                           WINHTTP_NO_PROXY_NAME, WINHTTP_NO_PROXY_BYPASS, 0);
    hConnect = WinHttpConnect(hSession, L"203.0.113.77", 8443, 0);
    for (i = 0; i < 3; i++) {
        DWORD avail = 0, got = 0;
        char rb[512];
        hRequest = WinHttpOpenRequest(hConnect, L"POST", routes[i], NULL,
                                      WINHTTP_NO_REFERER, WINHTTP_DEFAULT_ACCEPT_TYPES, WINHTTP_FLAG_SECURE);
        WinHttpSendRequest(hRequest, L"Content-Type: application/json\r\n", -1L,
                           (LPVOID)body, 42, 42, 0);
        WinHttpReceiveResponse(hRequest, NULL);
        WinHttpQueryDataAvailable(hRequest, &avail);
        WinHttpReadData(hRequest, rb, sizeof(rb), &got);
        WinHttpCloseHandle(hRequest);
    }
    WinHttpCloseHandle(hConnect);
    WinHttpCloseHandle(hSession);
    return 0;
}
