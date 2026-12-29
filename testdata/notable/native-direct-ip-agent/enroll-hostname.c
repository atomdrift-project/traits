#include <windows.h>
#include <winhttp.h>

int main(void) {
    const wchar_t *routes[] = { L"/api/v2/register", L"/api/v2/beacon" };
    const char *body = "{\"token\":\"alpha\",\"hwid\":\"HW-77\"}";
    HINTERNET s = WinHttpOpen(L"Client/1.0", 0, NULL, NULL, 0);
    HINTERNET c = WinHttpConnect(s, L"license.example.com", 8443, 0);
    int i;
    for (i = 0; i < (int)(sizeof(routes) / sizeof(routes[0])); i++) {
        HINTERNET q = WinHttpOpenRequest(c, L"POST", routes[i], NULL, NULL, NULL, WINHTTP_FLAG_SECURE);
        WinHttpSendRequest(q, L"Content-Type: application/json\r\n", -1L, (LPVOID)body, lstrlenA(body), lstrlenA(body), 0);
        WinHttpReceiveResponse(q, NULL);
        WinHttpCloseHandle(q);
    }
    return 0;
}
